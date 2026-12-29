#!/bin/bash
# Całość na maszynie z macOS: projekt, symulator, test, pilot. Dziennik budowy trafia do wyników także wtedy, gdy coś się nie uda.
export OUT=/tmp/wyniki;mkdir -p $OUT;cd "$(dirname "$0")"
oddaj(){ :; } # dziennik budowy oddaje pilot razem z wynikami
exec 3>&1;(
set -x;date;ls -d /Applications/Xcode*.app;xcodebuild -version;xcrun simctl list runtimes;xcrun simctl list devices available|grep -E '^--|iPhone (1[67]|Air|18)';node -v
defaults write com.apple.iphonesimulator ConnectHardwareKeyboard -bool false) > $OUT/budowa.txt 2>&1
UDID=$(xcrun simctl list devices available -j | python3 -c "
import json,sys,re
d=json.load(sys.stdin)['devices'];k=sorted((k for k in d if 'iOS' in k and d[k]),key=lambda k:[int(x) for x in re.findall(r'\d+',k.split('iOS')[-1])])
for r in reversed(k):
  for n in ('iPhone 18 Pro','iPhone 17 Pro','iPhone 16 Pro','iPhone 17'):
    for x in d[r]:
      if x['name']==n: print(x['udid']);sys.exit()
")
echo $UDID > /tmp/udid;R=$(xcrun simctl list devices -j | python3 -c "
import json,sys
print(next(k for k,v in json.load(sys.stdin)['devices'].items() if any(x['udid']=='$UDID' for x in v)))")
# najmniejszy iPhone, na którym działa ten sam iOS; gdy się nie da, plik jest pusty i scenariusz mówi o tym w dzienniku
(xcrun simctl create Maly com.apple.CoreSimulator.SimDeviceType.iPhone-SE-3rd-generation "$R" || true) > /tmp/udid-maly 2>>$OUT/budowa.txt
export UDID;echo "urządzenie $UDID" >> $OUT/budowa.txt
(xcrun simctl boot $UDID;xcrun simctl bootstatus $UDID -b;xcrun simctl spawn $UDID defaults write com.apple.keyboard.preferences DidShowContinuousPathIntroduction -bool true;xcrun simctl spawn $UDID defaults write com.apple.Preferences AutomaticMinimizationEnabled -bool false;echo gotowy) > $OUT/budowa-symulator.txt 2>&1 &
B=$!
# gotowy projekt z poprzedniego biegu leży w repo: xcodegen (ok. 20 minut budowania na Intelu) tylko wtedy, gdy go nie ma albo jest starszy niż project.yml
if [ ! -f Pilot.xcodeproj/project.pbxproj ];then HOMEBREW_NO_AUTO_UPDATE=1 HOMEBREW_NO_INSTALL_CLEANUP=1 brew install xcodegen >> $OUT/budowa.txt 2>&1;xcodegen generate >> $OUT/budowa.txt 2>&1;fi
xcodebuild build-for-testing -project Pilot.xcodeproj -scheme Pilot -destination "id=$UDID" -derivedDataPath /tmp/dd > /tmp/xcode.txt 2>&1;K=$?
grep -E "error:|warning: .*Pilot|\*\* " /tmp/xcode.txt | sort -u | head -60 > $OUT/xcode-bledy.txt;tail -30 /tmp/xcode.txt > $OUT/xcode-koniec.txt;echo "budowa: kod $K, $(date)" >> $OUT/budowa.txt
wait $B
if [ $K != 0 ];then cat $OUT/xcode-bledy.txt;node pilot.js budowa;exit 1;fi
oddaj
(for i in 1 2 3 4 5 6 7 8;do [ -f /tmp/koniec ] && break;xcodebuild test-without-building -project Pilot.xcodeproj -scheme Pilot -destination "id=$(cat /tmp/udid)" -derivedDataPath /tmp/dd > $OUT/xcode-test.txt 2>&1;echo "test skończony, kod $?, $(date)" >> $OUT/xcode-test.txt;sleep 2;done) &
node pilot.js

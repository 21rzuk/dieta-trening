# Składa skrót „Kuchnia” (niepodpisany) na iPhone'a: python3 -I buduj.py plik.shortcut
import plistlib,sys,uuid
O='\ufffc'
u=lambda n:str(uuid.uuid5(uuid.NAMESPACE_URL,'szlif-kuchnia-'+n)).upper()
D,T,F,X=u('dyktuj'),u('tekst'),u('plik'),u('tresc')
def out(i,n,**k):return{'Type':'ActionOutput','OutputUUID':i,'OutputName':n,**k}
def tok(s,L):
    at={};p=0
    for a in L:
        p=s.index(O,p);at['{%d, 1}'%p]=a;p+=1
    return{'WFSerializationType':'WFTextTokenString','Value':{'string':s,'attachmentsByRange':at}}
att=lambda a:{'WFSerializationType':'WFTextTokenAttachment','Value':a}
teraz={'Type':'CurrentDate','Aggrandizements':[{'Type':'WFDateFormatVariableAggrandizement','WFDateFormatStyle':'Custom','WFDateFormat':'yyyy-MM-dd HH:mm','WFISO8601IncludeTime':False}]}
A=[('dictatetext',{'UUID':D,'WFSpeechLanguage':'pl-PL','WFDictateTextStopListening':'After Pause'}),
('gettext',{'UUID':T,'WFTextActionText':tok(O+' '+O,[teraz,out(D,'Podyktowany tekst')])}),
('file.append',{'UUID':F,'WFInput':tok(O,[out(T,'Tekst')]),'WFFilePath':'kuchnia.txt','WFAppendFileWriteMode':'Append','WFAppendOnNewLine':True}),
('detect.text',{'UUID':X,'WFInput':att(out(F,'Dopisany plik'))}),
('setclipboard',{'WFInput':att(out(X,'Tekst'))}),
('notification',{'WFNotificationActionTitle':'Mam','WFNotificationActionBody':tok(O,[out(D,'Podyktowany tekst')]),'WFNotificationActionSound':True})]
P={'WFWorkflowActions':[{'WFWorkflowActionIdentifier':'is.workflow.actions.'+i,'WFWorkflowActionParameters':p}for i,p in A],
'WFWorkflowClientVersion':'2605.0.5','WFWorkflowMinimumClientVersion':900,'WFWorkflowMinimumClientVersionString':'900','WFWorkflowHasOutputFallback':False,'WFWorkflowHasShortcutInputVariables':False,
'WFWorkflowIcon':{'WFWorkflowIconStartColor':255,'WFWorkflowIconGlyphNumber':59511},'WFWorkflowImportQuestions':[],'WFWorkflowInputContentItemClasses':[],'WFWorkflowOutputContentItemClasses':[],'WFWorkflowTypes':[],'WFQuickActionSurfaces':[],'WFWorkflowName':'Kuchnia'}
open(sys.argv[1],'wb').write(plistlib.dumps(P,fmt=plistlib.FMT_BINARY))

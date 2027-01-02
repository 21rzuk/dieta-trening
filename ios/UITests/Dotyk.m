#import "Dotyk.h"
#import <XCTest/XCTest.h>
#import <objc/message.h>

@interface XCPointerEventPath : NSObject
- (instancetype)initForTouchAtPoint:(CGPoint)p offset:(double)t;
- (void)moveToPoint:(CGPoint)p atOffset:(double)t;
- (void)liftUpAtOffset:(double)t;
@end
@interface XCSynthesizedEventRecord : NSObject
- (instancetype)initWithName:(NSString *)n interfaceOrientation:(long long)o;
- (void)addPointerEventPath:(XCPointerEventPath *)p;
- (BOOL)synthesizeWithError:(NSError **)e;
@end
@protocol PilotSynteza
- (void)synthesizeEvent:(id)r completion:(void (^)(BOOL ok, NSError *e))k;
@end

NSString *DotykWykonaj(NSArray<NSArray<NSDictionary<NSString *, NSNumber *> *> *> *palce) {
  Class P = NSClassFromString(@"XCPointerEventPath"), R = NSClassFromString(@"XCSynthesizedEventRecord");
  if (!P || !R) return @"brak klas XCPointerEventPath albo XCSynthesizedEventRecord";
  XCSynthesizedEventRecord *rec = [[R alloc] initWithName:@"szlif" interfaceOrientation:1];
  for (NSArray<NSDictionary<NSString *, NSNumber *> *> *p in palce) {
    XCPointerEventPath *s = nil;
    double t = 0;
    for (NSDictionary<NSString *, NSNumber *> *a in p) {
      CGPoint q = CGPointMake([a[@"x"] doubleValue], [a[@"y"] doubleValue]);
      t = [a[@"t"] doubleValue];
      if (!s) s = [[P alloc] initForTouchAtPoint:q offset:t];
      else [s moveToPoint:q atOffset:t];
    }
    [s liftUpAtOffset:t];
    [rec addPointerEventPath:s];
  }
  __block NSError *e = nil;
  if ([rec respondsToSelector:@selector(synthesizeWithError:)]) {
    NSError *x = nil;
    return [rec synthesizeWithError:&x] ? nil : (x.description ?: @"synthesizeWithError: nie");
  }
  id d = [XCUIDevice sharedDevice];
  SEL g = NSSelectorFromString(@"eventSynthesizer");
  if (![d respondsToSelector:g]) return @"brak eventSynthesizer";
  id<PilotSynteza> syn = ((id (*)(id, SEL))objc_msgSend)(d, g);
  __block BOOL gotowe = NO;
  [syn synthesizeEvent:rec completion:^(BOOL ok, NSError *y) { e = y; gotowe = YES; }];
  while (!gotowe) [[NSRunLoop currentRunLoop] runUntilDate:[NSDate dateWithTimeIntervalSinceNow:0.005]];
  return e.description;
}

#import <Foundation/Foundation.h>
#import <CoreGraphics/CoreGraphics.h>
// Dowolny ruch palców z dokładnym czasem. Każdy palec to lista {x, y, t}: pierwszy punkt to dotknięcie, ostatni to oderwanie. Zwraca opis błędu albo nil.
NSString * _Nullable DotykWykonaj(NSArray<NSArray<NSDictionary<NSString *, NSNumber *> *> *> * _Nonnull palce);

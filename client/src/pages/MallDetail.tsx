import { useParams, Link } from "wouter";
import { ArrowLeft, MapPin, Star, Clock, Car, Tag, Navigation, Store, ChevronRight, Phone, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { malls } from "@/data/malls";
import { stores } from "@/data/stores";
import { promotions } from "@/data/promotions";

export default function MallDetail() {
  const { id } = useParams<{ id: string }>();
  const mall = malls.find((m) => m.id === id);
  const mallStores = stores.filter((s) => s.mallId === id);
  const mallPromos = promotions.filter((p) => p.mallId === id);

  if (!mall) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Mall not found</p>
      </div>
    );
  }

  const occupancyPct = Math.round(((mall.totalParkingSlots - mall.parkingSlots) / mall.totalParkingSlots) * 100);

  return (
    <div className="pb-20 mobile-scroll overflow-y-auto h-full">
      {/* Hero */}
      <div className="relative h-64">
        <img src={mall.image} alt={mall.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute top-12 left-4 right-4 flex items-center justify-between">
          <Link href="/discover">
            <button data-testid="button-back" className="w-9 h-9 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
          </Link>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="text-white font-bold text-2xl">{mall.name}</h1>
          <div className="flex items-center gap-2 mt-1">
            <MapPin className="w-3.5 h-3.5 text-white/80" />
            <p className="text-white/80 text-sm">{mall.address}</p>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-white text-sm font-semibold">{mall.rating}</span>
            </div>
            <Badge className="bg-white/20 text-white border-0 text-xs backdrop-blur-sm">
              {mall.floors} Floors
            </Badge>
            <Badge className="bg-white/20 text-white border-0 text-xs backdrop-blur-sm">
              {mall.totalStores} Stores
            </Badge>
          </div>
        </div>
      </div>

      {/* Quick Info */}
      <div className="px-4 mt-4 grid grid-cols-2 gap-3">
        <div className="bg-card rounded-xl p-3 border border-card-border flex items-center gap-3">
          <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
            <Clock className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Hours</p>
            <p className="text-sm font-semibold">{mall.openingHours}</p>
          </div>
        </div>
        <div className="bg-card rounded-xl p-3 border border-card-border flex items-center gap-3">
          <div className="w-9 h-9 bg-secondary/10 rounded-xl flex items-center justify-center">
            <MapPin className="w-4 h-4 text-secondary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Distance</p>
            <p className="text-sm font-semibold">{mall.distance}</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 mt-4 grid grid-cols-3 gap-3">
        <Link href="/map">
          <Button data-testid="button-open-map" className="w-full flex-col h-auto py-3 gap-1" size="sm">
            <Navigation className="w-4 h-4" />
            <span className="text-xs">Navigate</span>
          </Button>
        </Link>
        <Link href={`/parking?mall=${mall.id}`}>
          <Button data-testid="button-book-parking" variant="secondary" className="w-full flex-col h-auto py-3 gap-1" size="sm">
            <Car className="w-4 h-4" />
            <span className="text-xs">Parking</span>
          </Button>
        </Link>
        <Link href={`/discover`}>
          <Button data-testid="button-view-stores" variant="outline" className="w-full flex-col h-auto py-3 gap-1" size="sm">
            <Store className="w-4 h-4" />
            <span className="text-xs">Stores</span>
          </Button>
        </Link>
      </div>

      {/* Description */}
      <div className="px-4 mt-4">
        <div className="bg-card rounded-xl p-4 border border-card-border">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-secondary" />
            <p className="font-semibold text-sm">About {mall.name}</p>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">{mall.description}</p>
          <div className="flex gap-2 flex-wrap mt-3">
            {mall.tags.map((tag) => (
              <Badge key={tag} className="bg-muted text-muted-foreground border-0 text-xs font-normal">{tag}</Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Parking Status */}
      <div className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-foreground">Parking Availability</h2>
          <Link href={`/parking?mall=${mall.id}`}>
            <button data-testid="link-book-parking" className="text-primary text-xs font-medium">Book now</button>
          </Link>
        </div>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className={`text-xl font-bold ${mall.parkingAvailable ? "text-emerald-500" : "text-red-500"}`}>
                  {mall.parkingAvailable ? mall.parkingSlots : "0"} / {mall.totalParkingSlots}
                </p>
                <p className="text-xs text-muted-foreground">Slots available</p>
              </div>
              <div className="text-right">
                <Badge className={`${mall.parkingAvailable ? "bg-emerald-500/10 text-emerald-600" : "bg-red-500/10 text-red-500"} border-0`}>
                  {mall.parkingAvailable ? "Available" : "Full"}
                </Badge>
                <p className="text-xs text-muted-foreground mt-1">Peak: {mall.peakHours}</p>
              </div>
            </div>
            <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${occupancyPct > 80 ? "bg-red-500" : occupancyPct > 50 ? "bg-amber-500" : "bg-emerald-500"}`}
                style={{ width: `${occupancyPct}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">{occupancyPct}% occupied</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Promotions */}
      {mallPromos.length > 0 && (
        <div className="px-4 mt-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-foreground">Active Promotions</h2>
            <Link href="/promotions">
              <button data-testid="link-all-promos" className="text-primary text-xs font-medium flex items-center gap-1">
                See all <ChevronRight className="w-3 h-3" />
              </button>
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {mallPromos.map((promo) => (
              <Link key={promo.id} href={`/store/${promo.storeId}`}>
                <Card data-testid={`card-promo-mall-${promo.id}`} className="cursor-pointer hover-elevate">
                  <CardContent className="p-3 flex gap-3 items-center">
                    <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={promo.image} alt={promo.storeName} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{promo.storeName}</p>
                      <p className="text-muted-foreground text-xs truncate">{promo.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-primary font-bold text-sm">{promo.discount}</span>
                        {promo.badge && (
                          <Badge className="text-[10px] px-1.5 py-0 bg-primary/10 text-primary border-0 uppercase">
                            {promo.badge}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Stores in this mall */}
      {mallStores.length > 0 && (
        <div className="px-4 mt-4">
          <h2 className="font-bold text-foreground mb-3">Popular Stores</h2>
          <div className="grid grid-cols-2 gap-3">
            {mallStores.map((store) => (
              <Link key={store.id} href={`/store/${store.id}`}>
                <Card data-testid={`card-store-${store.id}`} className="cursor-pointer hover-elevate">
                  <CardContent className="p-0">
                    <div className="h-24 rounded-t-xl overflow-hidden">
                      <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3">
                      <p className="font-semibold text-sm">{store.name}</p>
                      <p className="text-xs text-muted-foreground">{store.floor}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span className="text-xs font-medium">{store.rating}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="h-4" />
    </div>
  );
}

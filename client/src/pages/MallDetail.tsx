import { useParams, Link } from "wouter";
import { ArrowLeft, MapPin, Star, Clock, Car, Tag, Navigation, Store, ChevronRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    <div className="mobile-scroll overflow-y-auto h-full bg-background">
      {/* Hero */}
      <div className="relative h-64">
        <img src={mall.image} alt={mall.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102035]/90 via-[#102035]/30 to-transparent" />
        <div className="absolute top-12 left-4">
          <Link href="/discover">
            <button data-testid="button-back" className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
          </Link>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="text-white font-bold text-[22px] leading-tight">{mall.name}</h1>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin className="w-3.5 h-3.5 text-white/80" />
            <p className="text-white/80 text-[13px]">{mall.address}</p>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-[#FFC533] fill-[#FFC533]" />
              <span className="text-white text-[13px] font-bold">{mall.rating}</span>
            </div>
            <span className="text-white/60">·</span>
            <span className="text-white/80 text-[13px]">{mall.floors} floors</span>
            <span className="text-white/60">·</span>
            <span className="text-white/80 text-[13px]">{mall.totalStores} stores</span>
          </div>
        </div>
      </div>

      {/* Info Row */}
      <div className="mx-4 -mt-5 bg-card rounded-[16px] shadow-md p-4 flex gap-4">
        <div className="flex-1 text-center border-r border-card-border">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <Clock className="w-4 h-4 text-primary" />
            <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wide">Hours</p>
          </div>
          <p className="text-[13px] font-bold text-foreground">{mall.openingHours}</p>
        </div>
        <div className="flex-1 text-center">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <MapPin className="w-4 h-4 text-primary" />
            <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wide">Distance</p>
          </div>
          <p className="text-[13px] font-bold text-foreground">{mall.distance}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mx-4 mt-4 grid grid-cols-3 gap-3">
        <Link href="/map">
          <button data-testid="button-open-map" className="w-full flex flex-col items-center gap-1.5 bg-[#F9903D] text-white rounded-[16px] py-3 shadow-sm">
            <Navigation className="w-5 h-5" />
            <span className="text-[12px] font-bold">Navigate</span>
          </button>
        </Link>
        <Link href={`/parking?mall=${mall.id}`}>
          <button data-testid="button-book-parking" className="w-full flex flex-col items-center gap-1.5 bg-primary text-white rounded-[16px] py-3 shadow-sm">
            <Car className="w-5 h-5" />
            <span className="text-[12px] font-bold">Parking</span>
          </button>
        </Link>
        <button data-testid="button-view-stores" className="w-full flex flex-col items-center gap-1.5 bg-muted text-foreground rounded-[16px] py-3">
          <Store className="w-5 h-5" />
          <span className="text-[12px] font-bold">Stores</span>
        </button>
      </div>

      {/* Description */}
      <div className="mx-4 mt-4 bg-card rounded-[16px] p-4 border border-card-border">
        <div className="flex items-center gap-2 mb-2">
          <Info className="w-4 h-4 text-primary" />
          <p className="font-bold text-[14px]">About {mall.name}</p>
        </div>
        <p className="text-muted-foreground text-[13px] leading-relaxed">{mall.description}</p>
        <div className="flex gap-2 flex-wrap mt-3">
          {mall.tags.map((tag) => (
            <span key={tag} className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">{tag}</span>
          ))}
        </div>
      </div>

      {/* Parking Status */}
      <div className="mx-4 mt-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold text-[16px] text-foreground">Parking Availability</h2>
          <Link href={`/parking?mall=${mall.id}`}>
            <span data-testid="link-book-parking" className="text-primary text-[12px] font-semibold">Book now</span>
          </Link>
        </div>
        <div className="bg-card rounded-[16px] p-4 border border-card-border">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className={`text-[22px] font-extrabold ${mall.parkingAvailable ? "text-[#388872]" : "text-[#E84040]"}`}>
                {mall.parkingAvailable ? mall.parkingSlots : "0"} / {mall.totalParkingSlots}
              </p>
              <p className="text-[12px] text-muted-foreground">Slots available</p>
            </div>
            <span className={`text-[12px] font-bold px-3 py-1.5 rounded-full ${mall.parkingAvailable ? "bg-[#388872]/10 text-[#388872]" : "bg-[#E84040]/10 text-[#E84040]"}`}>
              {mall.parkingAvailable ? "Available" : "Full"}
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${occupancyPct}%`,
                backgroundColor: occupancyPct > 80 ? "#E84040" : occupancyPct > 50 ? "#FFC533" : "#388872"
              }}
            />
          </div>
          <p className="text-[11px] text-muted-foreground mt-1.5">{occupancyPct}% occupied · Peak: {mall.peakHours}</p>
        </div>
      </div>

      {/* Active Promotions */}
      {mallPromos.length > 0 && (
        <div className="mx-4 mt-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-[16px] text-foreground">Active Promotions</h2>
            <Link href="/promotions">
              <span data-testid="link-all-promos" className="text-primary text-[12px] font-semibold flex items-center gap-0.5">
                See all <ChevronRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            {mallPromos.map((promo) => (
              <Link key={promo.id} href={`/store/${promo.storeId}`}>
                <div data-testid={`card-promo-mall-${promo.id}`} className="bg-card rounded-[16px] p-3 flex gap-3 items-center border border-card-border hover-elevate cursor-pointer">
                  <div className="w-12 h-12 rounded-[12px] overflow-hidden flex-shrink-0">
                    <img src={promo.image} alt={promo.storeName} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[13px]">{promo.storeName}</p>
                    <p className="text-muted-foreground text-[12px] truncate">{promo.title}</p>
                    <p className="text-primary font-bold text-[13px] mt-0.5">{promo.discount}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Stores */}
      {mallStores.length > 0 && (
        <div className="mx-4 mt-4 pb-4">
          <h2 className="font-bold text-[16px] text-foreground mb-3">Popular Stores</h2>
          <div className="grid grid-cols-2 gap-3">
            {mallStores.map((store) => (
              <Link key={store.id} href={`/store/${store.id}`}>
                <div data-testid={`card-store-${store.id}`} className="bg-card rounded-[16px] overflow-hidden shadow-sm cursor-pointer hover-elevate">
                  <div className="h-24">
                    <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3">
                    <p className="font-bold text-[13px]">{store.name}</p>
                    <p className="text-[12px] text-muted-foreground">{store.floor}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3 h-3 text-[#FFC533] fill-[#FFC533]" />
                      <span className="text-[12px] font-bold">{store.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import { useParams, Link } from "wouter";
import { ArrowLeft, MapPin, Star, Clock, Navigation, Heart, Tag, Phone, Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { stores } from "@/data/stores";
import { promotions } from "@/data/promotions";
import { malls } from "@/data/malls";
import { useToast } from "@/hooks/use-toast";

const badgeColors: Record<string, string> = {
  hot: "bg-[#E84040] text-white",
  new: "bg-[#388872] text-white",
  limited: "bg-[#FFC533] text-[#102035]",
  exclusive: "bg-purple-500 text-white",
};

export default function StoreDetail() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [saved, setSaved] = useState(false);

  const store = stores.find((s) => s.id === id);
  const mall = store ? malls.find((m) => m.id === store.mallId) : null;
  const storePromos = store ? promotions.filter((p) => store.promotionIds.includes(p.id)) : [];

  if (!store) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Store not found</p>
      </div>
    );
  }

  const handleSave = () => {
    setSaved(!saved);
    toast({
      title: saved ? "Removed from saved" : "Store saved",
      description: saved ? `${store.name} removed` : `${store.name} saved to your list`,
    });
  };

  const handleSavePromo = (promoTitle: string) => {
    toast({ title: "Promotion saved", description: `"${promoTitle}" added to your list` });
  };

  return (
    <div className="mobile-scroll overflow-y-auto h-full bg-background">
      {/* Hero */}
      <div className="relative h-60">
        <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102035]/90 via-transparent to-transparent" />
        <div className="absolute top-12 left-4 right-4 flex items-center justify-between">
          <Link href="/map">
            <button data-testid="button-back-store" className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
          </Link>
          <div className="flex items-center gap-2">
            <button data-testid="button-share-store" className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
              <Share2 className="w-4 h-4 text-white" />
            </button>
            <button
              data-testid="button-save-store"
              onClick={handleSave}
              className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30"
            >
              <Heart className={`w-4 h-4 ${saved ? "text-[#E84040] fill-[#E84040]" : "text-white"}`} />
            </button>
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <span className="bg-primary text-white text-[11px] font-bold px-2.5 py-1 rounded-full">{store.category}</span>
          <h1 className="text-white font-bold text-[22px] mt-1.5">{store.name}</h1>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-[#FFC533] fill-[#FFC533]" />
              <span className="text-white text-[13px] font-bold">{store.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-white/80" />
              <span className="text-white/80 text-[13px]">{store.floor} · {store.unit}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mx-4 mt-4 grid grid-cols-2 gap-3">
        <Link href="/map">
          <button data-testid="button-navigate-to-store" className="w-full flex items-center justify-center gap-2 bg-[#F9903D] text-white rounded-[16px] py-3 font-bold text-[14px] shadow-sm">
            <Navigation className="w-4 h-4" />
            Navigate Here
          </button>
        </Link>
        <button data-testid="button-call-store" className="w-full flex items-center justify-center gap-2 bg-card text-foreground rounded-[16px] py-3 font-bold text-[14px] border border-card-border">
          <Phone className="w-4 h-4" />
          Call Store
        </button>
      </div>

      {/* Info Cards */}
      <div className="mx-4 mt-4 grid grid-cols-2 gap-3">
        <div className="bg-card rounded-[16px] p-3 border border-card-border">
          <div className="flex items-center gap-2 mb-1.5">
            <Clock className="w-4 h-4 text-primary" />
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">Hours</p>
          </div>
          <p className="text-[14px] font-bold text-foreground">{store.openingHours}</p>
          <div className="flex items-center gap-1 mt-1">
            <div className="w-1.5 h-1.5 bg-[#388872] rounded-full" />
            <span className="text-[12px] text-[#388872] font-semibold">Open now</span>
          </div>
        </div>
        <div className="bg-card rounded-[16px] p-3 border border-card-border">
          <div className="flex items-center gap-2 mb-1.5">
            <MapPin className="w-4 h-4 text-primary" />
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">Location</p>
          </div>
          <p className="text-[14px] font-bold text-foreground">{store.floor}</p>
          <p className="text-[12px] text-muted-foreground">{mall?.name}</p>
        </div>
      </div>

      {/* About */}
      <div className="mx-4 mt-4 bg-card rounded-[16px] p-4 border border-card-border">
        <h2 className="font-bold text-[14px] mb-2">About {store.name}</h2>
        <p className="text-muted-foreground text-[13px] leading-relaxed">{store.description}</p>
        <div className="flex gap-2 flex-wrap mt-3">
          {store.tags.map((tag) => (
            <span key={tag} className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">{tag}</span>
          ))}
        </div>
      </div>

      {/* Promotions */}
      {storePromos.length > 0 && (
        <div className="mx-4 mt-4 pb-4">
          <div className="flex items-center gap-2 mb-3">
            <Tag className="w-4 h-4 text-primary" />
            <h2 className="font-bold text-[16px] text-foreground">Active Promotions</h2>
          </div>
          <div className="flex flex-col gap-3">
            {storePromos.map((promo) => (
              <div key={promo.id} data-testid={`card-promo-store-${promo.id}`} className="bg-card rounded-[16px] p-4 border-2 border-primary/20">
                <div className="flex items-start gap-2 mb-2">
                  <span className="text-primary font-extrabold text-[20px]">{promo.discount}</span>
                  {promo.badge && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase mt-1 ${badgeColors[promo.badge]}`}>
                      {promo.badge}
                    </span>
                  )}
                </div>
                <p className="font-bold text-[14px] text-foreground">{promo.title}</p>
                <p className="text-[13px] text-muted-foreground mt-1 leading-relaxed">{promo.description}</p>
                {promo.minPurchase && (
                  <p className="text-[12px] text-muted-foreground mt-1">Min: {promo.minPurchase}</p>
                )}
                <p className="text-[12px] text-[#E84040] font-semibold mt-1.5">Until {promo.validUntil}</p>
                <button
                  data-testid={`button-save-promo-${promo.id}`}
                  onClick={() => handleSavePromo(promo.title)}
                  className="w-full mt-3 flex items-center justify-center gap-2 border border-primary text-primary rounded-[12px] py-2.5 text-[13px] font-bold"
                >
                  <Heart className="w-3.5 h-3.5" />
                  Save Promotion
                </button>
                {promo.terms && (
                  <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">* {promo.terms}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

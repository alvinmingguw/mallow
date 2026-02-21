import { useParams, Link } from "wouter";
import { ArrowLeft, MapPin, Star, Clock, Navigation, Heart, Tag, Phone, Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { stores } from "@/data/stores";
import { promotions } from "@/data/promotions";
import { malls } from "@/data/malls";
import { useToast } from "@/hooks/use-toast";

const badgeColors: Record<string, string> = {
  hot: "bg-red-500 text-white",
  new: "bg-emerald-500 text-white",
  limited: "bg-amber-500 text-white",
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
      description: saved ? `${store.name} removed from your list` : `${store.name} added to your saved stores`,
    });
  };

  const handleSavePromo = (promoTitle: string) => {
    toast({
      title: "Promotion saved",
      description: `"${promoTitle}" added to your promotions`,
    });
  };

  return (
    <div className="pb-20 mobile-scroll overflow-y-auto h-full">
      {/* Hero */}
      <div className="relative h-64">
        <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute top-12 left-4 right-4 flex items-center justify-between">
          <Link href="/map">
            <button data-testid="button-back-store" className="w-9 h-9 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
          </Link>
          <div className="flex items-center gap-2">
            <button
              data-testid="button-share-store"
              className="w-9 h-9 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center"
            >
              <Share2 className="w-4 h-4 text-white" />
            </button>
            <button
              data-testid="button-save-store"
              onClick={handleSave}
              className="w-9 h-9 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center"
            >
              <Heart className={`w-4 h-4 ${saved ? "text-red-400 fill-red-400" : "text-white"}`} />
            </button>
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <Badge className="bg-primary text-white border-0 mb-2">{store.category}</Badge>
          <h1 className="text-white font-bold text-2xl">{store.name}</h1>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-white text-sm font-semibold">{store.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-white/80" />
              <span className="text-white/80 text-sm">{store.floor} · {store.unit}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 mt-4 grid grid-cols-2 gap-3">
        <Link href="/map">
          <Button data-testid="button-navigate-to-store" className="w-full gap-2">
            <Navigation className="w-4 h-4" />
            Navigate Here
          </Button>
        </Link>
        <Button data-testid="button-call-store" variant="outline" className="w-full gap-2">
          <Phone className="w-4 h-4" />
          Call Store
        </Button>
      </div>

      {/* Info Cards */}
      <div className="px-4 mt-4 grid grid-cols-2 gap-3">
        <div className="bg-card rounded-xl p-3 border border-card-border">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-secondary" />
            <p className="text-xs font-semibold text-muted-foreground">Opening Hours</p>
          </div>
          <p className="text-sm font-bold text-foreground">{store.openingHours}</p>
          <div className="flex items-center gap-1 mt-1">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            <span className="text-xs text-emerald-600 font-medium">Open now</span>
          </div>
        </div>
        <div className="bg-card rounded-xl p-3 border border-card-border">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-4 h-4 text-primary" />
            <p className="text-xs font-semibold text-muted-foreground">Location</p>
          </div>
          <p className="text-sm font-bold text-foreground">{store.floor}</p>
          <p className="text-xs text-muted-foreground">{mall?.name}</p>
        </div>
      </div>

      {/* Description */}
      <div className="px-4 mt-4">
        <div className="bg-card rounded-xl p-4 border border-card-border">
          <h2 className="font-bold text-sm mb-2">About {store.name}</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">{store.description}</p>
          <div className="flex gap-2 flex-wrap mt-3">
            {store.tags.map((tag) => (
              <Badge key={tag} className="bg-muted text-muted-foreground border-0 text-xs font-normal">{tag}</Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Active Promotions */}
      {storePromos.length > 0 && (
        <div className="px-4 mt-4">
          <div className="flex items-center gap-2 mb-3">
            <Tag className="w-4 h-4 text-primary" />
            <h2 className="font-bold text-foreground">Active Promotions</h2>
          </div>
          <div className="flex flex-col gap-3">
            {storePromos.map((promo) => (
              <Card key={promo.id} data-testid={`card-promo-store-${promo.id}`} className="border border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-primary font-bold text-lg">{promo.discount}</span>
                        {promo.badge && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${badgeColors[promo.badge]}`}>
                            {promo.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-semibold text-sm text-foreground">{promo.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{promo.description}</p>
                      {promo.minPurchase && (
                        <p className="text-xs text-muted-foreground mt-1">Min purchase: {promo.minPurchase}</p>
                      )}
                      <p className="text-xs text-red-500 mt-2">Valid until: {promo.validUntil}</p>
                    </div>
                  </div>
                  <Button
                    data-testid={`button-save-promo-${promo.id}`}
                    size="sm"
                    variant="outline"
                    className="w-full mt-3 gap-2"
                    onClick={() => handleSavePromo(promo.title)}
                  >
                    <Heart className="w-3.5 h-3.5" />
                    Save Promotion
                  </Button>
                  {promo.terms && (
                    <p className="text-[10px] text-muted-foreground mt-2 leading-relaxed">* {promo.terms}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div className="h-4" />
    </div>
  );
}

import { useState } from "react";
import { Link } from "wouter";
import { MapPin, Navigation, Car, Tag, Store, Bell, ChevronRight, Star, Clock, Zap, TrendingUp, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { malls } from "@/data/malls";
import { promotions } from "@/data/promotions";
import { myVouchers } from "@/data/vouchers";
import { getRecommendedPromotions, defaultPreferences } from "@/lib/recommendations";

const currentMall = malls[0];
const recommended = getRecommendedPromotions(defaultPreferences, promotions).slice(0, 5);

const quickActions = [
  { icon: Navigation, label: "Navigate", color: "bg-primary", href: "/map", testId: "quick-navigate" },
  { icon: Car, label: "Parking", color: "bg-secondary", href: "/parking", testId: "quick-parking" },
  { icon: Tag, label: "Vouchers", color: "bg-amber-500 dark:bg-amber-600", href: "/vouchers", testId: "quick-vouchers" },
  { icon: Store, label: "Discover", color: "bg-emerald-600 dark:bg-emerald-700", href: "/discover", testId: "quick-discover" },
];

const badgeColors: Record<string, string> = {
  hot: "bg-red-500 text-white",
  new: "bg-emerald-500 text-white",
  limited: "bg-amber-500 text-white",
  exclusive: "bg-purple-500 text-white",
};

export default function Home() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const activeVouchers = myVouchers.filter(v => !v.used);

  return (
    <div className="pb-20 mobile-scroll overflow-y-auto h-full">
      {/* Header */}
      <div className="brand-gradient px-4 pt-12 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-white/30 blur-2xl" />
          <div className="absolute bottom-0 left-8 w-24 h-24 rounded-full bg-white/20 blur-xl" />
        </div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/80 text-sm font-medium">Good morning</p>
              <h1 className="text-white text-2xl font-bold">Alex Rasyid</h1>
            </div>
            <button
              data-testid="button-notifications"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
            >
              <Bell className="w-5 h-5 text-white" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border-2 border-white" />
            </button>
          </div>

          {/* Location Card */}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 flex items-center gap-3">
            <div className="w-9 h-9 bg-white/30 rounded-xl flex items-center justify-center flex-shrink-0">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white/70 text-xs">You're currently at</p>
              <p className="text-white font-semibold text-sm truncate">{currentMall.name}</p>
              <p className="text-white/70 text-xs">{currentMall.location}</p>
            </div>
            <Badge className="bg-emerald-400/30 text-white border-0 text-xs">Inside</Badge>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 -mt-4">
        <div className="bg-card rounded-2xl shadow-md p-4 grid grid-cols-4 gap-2">
          {quickActions.map(({ icon: Icon, label, color, href, testId }) => (
            <Link key={label} href={href}>
              <button data-testid={testId} className="flex flex-col items-center gap-2 w-full">
                <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center shadow-sm`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-medium text-foreground text-center leading-tight">{label}</span>
              </button>
            </Link>
          ))}
        </div>
      </div>

      {/* Active Voucher Alert */}
      {activeVouchers.length > 0 && (
        <div className="px-4 mt-4">
          <Link href="/vouchers/wallet">
            <div
              data-testid="card-active-vouchers"
              className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover-elevate"
            >
              <div className="w-10 h-10 bg-white/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">{activeVouchers.length} Active Voucher{activeVouchers.length > 1 ? "s" : ""}</p>
                <p className="text-white/80 text-xs">Tap to view & redeem</p>
              </div>
              <ChevronRight className="w-5 h-5 text-white" />
            </div>
          </Link>
        </div>
      )}

      {/* Parking Status */}
      <div className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-foreground">Parking Status</h2>
          <Link href="/parking">
            <button data-testid="link-all-parking" className="text-primary text-xs font-medium flex items-center gap-1">
              Book now <ChevronRight className="w-3 h-3" />
            </button>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {malls.slice(0, 2).map((mall) => (
            <Link key={mall.id} href={`/mall/${mall.id}`}>
              <Card data-testid={`card-parking-${mall.id}`} className="cursor-pointer hover-elevate">
                <CardContent className="p-3">
                  <p className="font-semibold text-sm text-foreground truncate">{mall.name}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className={`w-2 h-2 rounded-full ${mall.parkingAvailable ? "bg-emerald-500" : "bg-red-500"}`} />
                    <p className={`text-xs font-medium ${mall.parkingAvailable ? "text-emerald-600" : "text-red-500"}`}>
                      {mall.parkingAvailable ? `${mall.parkingSlots} slots` : "Full"}
                    </p>
                  </div>
                  <div className="mt-2 w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${mall.parkingAvailable ? "bg-emerald-500" : "bg-red-500"}`}
                      style={{ width: `${(mall.parkingSlots / mall.totalParkingSlots) * 100}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    {mall.parkingSlots}/{mall.totalParkingSlots} available
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* AI Recommended Promotions */}
      <div className="px-4 mt-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-primary" />
            </div>
            <h2 className="text-base font-bold text-foreground">For You</h2>
            <Badge className="text-[10px] px-1.5 py-0 bg-primary/10 text-primary border-0">AI Picks</Badge>
          </div>
          <Link href="/promotions">
            <button data-testid="link-all-promotions" className="text-primary text-xs font-medium flex items-center gap-1">
              See all <ChevronRight className="w-3 h-3" />
            </button>
          </Link>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 mobile-scroll -mx-0">
          {recommended.map((promo) => (
            <Link key={promo.id} href={`/store/${promo.storeId}`}>
              <div
                data-testid={`card-promo-${promo.id}`}
                className="flex-shrink-0 w-56 bg-card rounded-2xl border border-card-border overflow-hidden hover-elevate cursor-pointer"
              >
                <div className="relative h-28">
                  <img
                    src={promo.image}
                    alt={promo.storeName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {promo.badge && (
                    <span className={`absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${badgeColors[promo.badge]}`}>
                      {promo.badge}
                    </span>
                  )}
                  <div className="absolute bottom-2 left-2">
                    <p className="text-white font-bold text-base leading-none">{promo.discount}</p>
                  </div>
                </div>
                <div className="p-3">
                  <p className="font-semibold text-sm text-foreground leading-tight">{promo.title}</p>
                  <p className="text-muted-foreground text-xs mt-0.5">{promo.storeName}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <MapPin className="w-3 h-3 text-muted-foreground" />
                    <p className="text-[10px] text-muted-foreground">{promo.location}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Trending Malls */}
      <div className="px-4 mt-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-secondary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5 text-secondary" />
            </div>
            <h2 className="text-base font-bold text-foreground">Nearby Malls</h2>
          </div>
          <Link href="/discover">
            <button data-testid="link-all-malls" className="text-primary text-xs font-medium flex items-center gap-1">
              See all <ChevronRight className="w-3 h-3" />
            </button>
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          {malls.slice(0, 3).map((mall) => (
            <Link key={mall.id} href={`/mall/${mall.id}`}>
              <Card data-testid={`card-mall-home-${mall.id}`} className="cursor-pointer hover-elevate">
                <CardContent className="p-0 flex items-center gap-3">
                  <img src={mall.image} alt={mall.name} className="w-20 h-20 object-cover rounded-l-xl flex-shrink-0" />
                  <div className="flex-1 py-3 pr-3 min-w-0">
                    <p className="font-semibold text-sm text-foreground">{mall.name}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-muted-foreground" />
                      <p className="text-muted-foreground text-xs">{mall.location} · {mall.distance}</p>
                    </div>
                    <div className="flex items-center gap-3 mt-2 flex-wrap gap-y-1">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span className="text-xs font-medium">{mall.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{mall.openingHours}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={`text-[10px] px-1.5 ${mall.parkingAvailable ? "bg-emerald-500/10 text-emerald-600 border-0" : "bg-red-500/10 text-red-500 border-0"}`}>
                        {mall.parkingAvailable ? `${mall.parkingSlots} parking` : "No parking"}
                      </Badge>
                      <Badge className="text-[10px] px-1.5 bg-primary/10 text-primary border-0">
                        {mall.promotionsCount} promos
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}

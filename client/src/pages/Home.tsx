import { useState } from "react";
import { Link } from "wouter";
import { MapPin, Navigation, Car, Ticket, Store, Bell, ChevronRight, ChevronDown, Star, Clock, Zap, TrendingUp, Gift } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { malls } from "@/data/malls";
import { promotions } from "@/data/promotions";
import { myVouchers } from "@/data/vouchers";
import malligenceLogo from "@assets/Malligence_1771683250023.png";

const currentMall = malls[0];

// Curated featured order: alternate categories so no 3 beauty promos back-to-back
const featuredIds = ["p1", "p10", "p2", "p11", "p14"];
const promoMap = Object.fromEntries(promotions.map((p) => [p.id, p]));
const recommended = featuredIds.map((id) => promoMap[id]).filter(Boolean);

const quickActions = [
  { icon: Navigation, label: "Navigate", bg: "#F9903D", href: "/map", testId: "quick-navigate" },
  { icon: Car, label: "Parking", bg: "#3483E9", href: "/parking", testId: "quick-parking" },
  { icon: Ticket, label: "Vouchers", bg: "#FFC533", href: "/vouchers", testId: "quick-vouchers" },
  { icon: Store, label: "Stores", bg: "#388872", href: "/discover", testId: "quick-discover" },
];

const badgeColors: Record<string, string> = {
  hot: "bg-[#E84040] text-white",
  new: "bg-[#388872] text-white",
  limited: "bg-[#FFC533] text-[#102035]",
  exclusive: "bg-purple-500 text-white",
};

const mallAccentColors = ["#3483E9", "#F9903D", "#388872", "#FFC533"];

export default function Home() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const activeVouchers = myVouchers.filter(v => !v.used);
  const totalVoucherValue = activeVouchers.reduce((sum, v) => sum + v.value, 0);

  return (
    <div className="mobile-scroll overflow-y-auto h-full bg-background">
      {/* Header — navy→blue gradient */}
      <div className="header-gradient px-4 pt-12 pb-6 relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/30 flex-shrink-0 bg-white">
              <img src={malligenceLogo} alt="Malligence" className="w-full h-full object-cover scale-125 -translate-y-1" />
            </div>
            <div>
              <p className="text-white/70 text-xs font-medium">Good morning,</p>
              <p className="text-white text-[18px] font-bold leading-tight">Sarah Adillah</p>
            </div>
          </div>
          <button
            data-testid="button-notifications"
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative w-10 h-10 bg-white/15 rounded-full flex items-center justify-center border border-white/20"
          >
            <Bell className="w-5 h-5 text-white" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#F9903D] rounded-full border border-white" />
          </button>
        </div>

        {/* Pill Location Selector */}
        <button
          data-testid="button-location-selector"
          className="w-full flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-4 py-2.5"
        >
          <MapPin className="w-4 h-4 text-[#FFC533] flex-shrink-0" />
          <span className="flex-1 text-left text-white text-sm font-semibold truncate">{currentMall.name}</span>
          <ChevronDown className="w-4 h-4 text-white/70 flex-shrink-0" />
        </button>
      </div>

      {/* Quick Actions — white card below header with gap */}
      <div className="mx-4 mt-5 bg-card rounded-[20px] shadow-md p-4">
        <div className="grid grid-cols-4 gap-2">
          {quickActions.map(({ icon: Icon, label, bg, href, testId }) => (
            <Link key={label} href={href} data-testid={testId} className="flex flex-col items-center gap-2">
              <div
                className="w-14 h-14 rounded-[16px] flex items-center justify-center shadow-sm"
                style={{ backgroundColor: bg }}
              >
                <Icon className="w-6 h-6 text-white" strokeWidth={1.75} />
              </div>
              <span className="text-[12px] font-semibold text-foreground text-center leading-tight">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* E-Voucher Balance Card */}
      <div className="mx-4 mt-4">
        <Link href="/vouchers/wallet" data-testid="card-voucher-balance">
          <div className="voucher-gradient rounded-[20px] p-4 flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Ticket className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white/80 text-xs font-semibold uppercase tracking-wide">E-Voucher Balance</p>
              <p className="text-white font-extrabold text-xl leading-tight">
                Rp {totalVoucherValue.toLocaleString("id-ID")}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-white/25 rounded-full px-3 py-1.5">
                <p className="text-white text-xs font-bold">Top Up</p>
              </div>
              <ChevronRight className="w-5 h-5 text-white" />
            </div>
          </div>
        </Link>
      </div>

      {/* Active Parking Banner (conditional) */}
      {malls[0].parkingAvailable && (
        <div className="mx-4 mt-3">
          <Link href="/parking" data-testid="card-active-parking">
            <div className="parking-gradient rounded-[20px] p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0">
                <Car className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white/70 text-xs">Active Parking</p>
                <p className="text-white font-bold text-sm">Slot B1-A3 · Grand Indonesia</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-[#388872] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">Active</span>
                <ChevronRight className="w-5 h-5 text-white/70" />
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Featured Promotions */}
      <div className="mt-5">
        <div className="flex items-center justify-between px-4 mb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" />
            <h2 className="text-[16px] font-bold text-foreground">Featured Promotions</h2>
            <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">AI</span>
          </div>
          <Link href="/promotions" data-testid="link-all-promotions">
            <span className="text-primary text-xs font-semibold flex items-center gap-0.5">
              See all <ChevronRight className="w-3 h-3" />
            </span>
          </Link>
        </div>
        <div className="flex gap-3 px-4 overflow-x-auto mobile-scroll pb-1">
          {recommended.map((promo) => (
            <Link key={promo.id} href={`/store/${promo.storeId}`}>
              <div
                data-testid={`card-promo-${promo.id}`}
                className="flex-shrink-0 w-[180px] bg-card rounded-[16px] shadow-sm overflow-visible cursor-pointer"
                style={{ height: 220 }}
              >
                <div className="relative rounded-[16px] overflow-hidden h-full flex flex-col">
                  <div className="relative flex-shrink-0" style={{ height: 140 }}>
                    <img src={promo.image} alt={promo.storeName} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    {promo.badge && (
                      <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${badgeColors[promo.badge]}`}>
                        {promo.badge}
                      </span>
                    )}
                    <div className="absolute bottom-2 left-2 right-2">
                      <span className="bg-white text-[#102035] text-xs font-extrabold px-2.5 py-1 rounded-full inline-block">
                        {promo.discount}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 p-3 flex flex-col justify-center">
                    <p className="font-bold text-[13px] text-foreground leading-tight line-clamp-1">{promo.storeName}</p>
                    <p className="text-muted-foreground text-[11px] mt-0.5 leading-tight line-clamp-1">{promo.title}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Nearby Malls */}
      <div className="mt-5 px-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h2 className="text-[16px] font-bold text-foreground">Nearby Malls</h2>
          </div>
          <Link href="/discover" data-testid="link-all-malls">
            <span className="text-primary text-xs font-semibold flex items-center gap-0.5">
              See all <ChevronRight className="w-3 h-3" />
            </span>
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          {malls.map((mall, idx) => (
            <Link key={mall.id} href={`/mall/${mall.id}`}>
              <div
                data-testid={`card-mall-home-${mall.id}`}
                className="bg-card rounded-[16px] shadow-sm cursor-pointer hover-elevate flex items-center overflow-hidden"
                style={{ borderLeft: `5px solid ${mallAccentColors[idx % mallAccentColors.length]}` }}
              >
                <div className="flex-1 px-4 py-3 min-w-0">
                  <p className="font-bold text-[14px] text-foreground">{mall.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                    <p className="text-muted-foreground text-[12px] truncate">{mall.location}</p>
                  </div>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${mall.parkingAvailable ? "bg-[#388872]/10 text-[#388872]" : "bg-[#E84040]/10 text-[#E84040]"}`}>
                      {mall.parkingAvailable ? `${mall.parkingSlots} parking` : "Parking full"}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                      {mall.promotionsCount} promos
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end pr-4 gap-1.5 flex-shrink-0">
                  <span className="text-[11px] font-semibold text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{mall.distance}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#FFC533] fill-[#FFC533]" />
                    <span className="text-[12px] font-bold text-foreground">{mall.rating}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

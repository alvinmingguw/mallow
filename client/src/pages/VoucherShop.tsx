import { useState } from "react";
import { Link } from "wouter";
import { Ticket, CheckCircle2, Wallet, ChevronRight, Shield, Sparkles, TrendingUp } from "lucide-react";
import { vouchers, myVouchers } from "@/data/vouchers";
import { useToast } from "@/hooks/use-toast";

const formatRp = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

const voucherStyles: Record<string, {
  gradient: string;
  overlayGradient: string;
  accentColor: string;
  image: string;
}> = {
  blue: {
    gradient: "linear-gradient(135deg, rgba(16,32,53,0.88) 0%, rgba(52,131,233,0.82) 100%)",
    overlayGradient: "linear-gradient(to top, rgba(16,32,53,0.95) 0%, rgba(52,131,233,0.4) 60%, transparent 100%)",
    accentColor: "#3483E9",
    image: "/images/mall-grand.png",
  },
  orange: {
    gradient: "linear-gradient(135deg, rgba(232,98,10,0.88) 0%, rgba(249,144,61,0.82) 100%)",
    overlayGradient: "linear-gradient(to top, rgba(200,70,0,0.95) 0%, rgba(249,144,61,0.45) 60%, transparent 100%)",
    accentColor: "#F9903D",
    image: "/images/mall-plaza.png",
  },
  yellow: {
    gradient: "linear-gradient(135deg, rgba(180,120,0,0.88) 0%, rgba(255,197,51,0.82) 100%)",
    overlayGradient: "linear-gradient(to top, rgba(140,90,0,0.95) 0%, rgba(255,197,51,0.45) 60%, transparent 100%)",
    accentColor: "#FFC533",
    image: "/images/mall-central.png",
  },
  teal: {
    gradient: "linear-gradient(135deg, rgba(16,32,53,0.88) 0%, rgba(56,136,114,0.82) 100%)",
    overlayGradient: "linear-gradient(to top, rgba(16,32,53,0.95) 0%, rgba(56,136,114,0.45) 60%, transparent 100%)",
    accentColor: "#388872",
    image: "/images/mall-pondok.png",
  },
};

export default function VoucherShop() {
  const { toast } = useToast();
  const [purchasing, setPurchasing] = useState<string | null>(null);
  const [purchased, setPurchased] = useState<string[]>([]);

  const handlePurchase = (voucherId: string, v: typeof vouchers[0]) => {
    setPurchasing(voucherId);
    setTimeout(() => {
      setPurchased((prev) => [...prev, voucherId]);
      setPurchasing(null);
      toast({ title: "Voucher purchased!", description: `${v.title} (${formatRp(v.value)}) added to your wallet.` });
    }, 1500);
  };

  const activeVouchers = myVouchers.filter(v => !v.used);
  const activeVoucherCount = activeVouchers.length;
  const totalBalance = activeVouchers.reduce((sum, v) => sum + v.value, 0);

  return (
    <div className="mobile-scroll overflow-y-auto h-full bg-background">

      {/* Header — matches other pages style */}
      <div className="voucher-gradient px-4 pt-12 pb-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-2 right-6 w-28 h-28 rounded-full bg-white blur-2xl" />
        </div>
        <div className="relative flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-white/70" />
              <span className="text-white/70 text-[11px] font-bold uppercase tracking-widest">E-Vouchers</span>
            </div>
            <h1 className="text-white font-bold text-[22px]">Voucher Shop</h1>
            <p className="text-white/80 text-[13px] mt-0.5">Save more every visit</p>
          </div>
          <Link href="/vouchers/wallet">
            <button data-testid="link-my-wallet" className="flex items-center gap-2 bg-white/20 px-3 py-2 rounded-full border border-white/30">
              <Wallet className="w-4 h-4 text-white" />
              <span className="text-white text-[13px] font-bold">{activeVoucherCount}</span>
            </button>
          </Link>
        </div>

        {/* Stats row */}
        <div className="relative flex gap-3">
          {[
            { label: "Options", value: `${vouchers.length}` },
            { label: "Max Saving", value: "10%" },
            { label: "Partner Malls", value: "4" },
          ].map(({ label, value }) => (
            <div key={label} className="flex-1 bg-white/15 rounded-[14px] p-3 text-center border border-white/20">
              <p className="text-white font-extrabold text-[16px]">{value}</p>
              <p className="text-white/70 text-[11px]">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Current Balance Card */}
      <div className="mx-4 mt-4 bg-card rounded-[20px] shadow-sm border border-card-border p-4 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-[#F9903D]/10 flex items-center justify-center flex-shrink-0">
          <Wallet className="w-6 h-6 text-[#F9903D]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[12px] text-muted-foreground font-semibold">Your Voucher Balance</p>
          <p className="text-[22px] font-extrabold text-foreground leading-tight">{formatRp(totalBalance)}</p>
          <p className="text-[12px] text-muted-foreground mt-0.5">{activeVoucherCount} active voucher{activeVoucherCount !== 1 ? "s" : ""}</p>
        </div>
        <Link href="/vouchers/wallet">
          <button data-testid="button-view-wallet-balance" className="flex-shrink-0 bg-[#F9903D]/10 text-[#F9903D] text-[12px] font-bold px-3.5 py-2 rounded-full border border-[#F9903D]/20">
            View
          </button>
        </Link>
      </div>

      {/* Trust badges */}
      <div className="mx-4 mt-3 flex gap-3">
        <div className="flex-1 flex items-center gap-2 bg-card rounded-[14px] p-3 border border-card-border">
          <Shield className="w-4 h-4 text-[#388872] flex-shrink-0" />
          <span className="text-[12px] text-muted-foreground font-semibold">Secure Payment</span>
        </div>
        <div className="flex-1 flex items-center gap-2 bg-card rounded-[14px] p-3 border border-card-border">
          <TrendingUp className="w-4 h-4 text-primary flex-shrink-0" />
          <span className="text-[12px] text-muted-foreground font-semibold">Best Value</span>
        </div>
      </div>

      {/* Vouchers */}
      <div className="px-4 mt-5 pb-6">
        <h2 className="font-bold text-[17px] text-foreground mb-4">Available Vouchers</h2>
        <div className="flex flex-col gap-5">
          {vouchers.map((v) => {
            const style = voucherStyles[v.color] ?? voucherStyles.blue;
            const saving = v.value - v.price;
            const isPurchased = purchased.includes(v.id);

            return (
              <div key={v.id} data-testid={`card-voucher-${v.id}`} className="rounded-[24px] overflow-hidden shadow-md">

                {/* Photo + gradient hero area */}
                <div className="relative h-48">
                  <img
                    src={style.image}
                    alt={v.mall}
                    className="w-full h-full object-cover"
                  />
                  {/* Color gradient overlay */}
                  <div className="absolute inset-0" style={{ background: style.overlayGradient }} />

                  {/* Popular badge */}
                  {v.popular && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm">
                      <Sparkles className="w-3 h-3 text-[#F9903D]" />
                      <span className="text-[#102035] text-[10px] font-extrabold">POPULAR</span>
                    </div>
                  )}

                  {/* Voucher info overlaid on photo */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white/70 text-[11px] font-bold uppercase tracking-wider mb-0.5">{v.mall}</p>
                    <p className="text-white/85 text-[14px] font-semibold">{v.title}</p>
                    <div className="flex items-end justify-between mt-1">
                      <p className="text-white font-extrabold text-[30px] leading-none">{formatRp(v.value)}</p>
                      <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center">
                        <Ticket className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <p className="text-white/60 text-[12px] mt-1">Valid for {v.validityDays} days</p>
                  </div>
                </div>

                {/* Ticket perforation */}
                <div className="bg-background flex items-center h-5 relative">
                  <div className="absolute -left-2.5 w-5 h-5 rounded-full bg-background" />
                  <div className="flex-1 border-t-2 border-dashed border-card-border mx-5" />
                  <div className="absolute -right-2.5 w-5 h-5 rounded-full bg-background" />
                </div>

                {/* Footer */}
                <div className="bg-card px-4 pb-4 pt-3 border border-t-0 border-card-border rounded-b-[24px]">
                  {/* Price row */}
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-[11px] text-muted-foreground font-semibold">You pay</p>
                      <p className="text-[22px] font-extrabold text-foreground">{formatRp(v.price)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-muted-foreground font-semibold">You save</p>
                      <p className="text-[20px] font-extrabold text-[#388872]">+{formatRp(saving)}</p>
                    </div>
                  </div>

                  {/* Category chips */}
                  <div className="flex gap-1.5 flex-wrap mb-3">
                    {v.categories.map((cat) => (
                      <span key={cat} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">{cat}</span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-[12px] text-muted-foreground mb-4 leading-relaxed">{v.description}</p>

                  {/* Buy button */}
                  <button
                    data-testid={`button-buy-${v.id}`}
                    disabled={purchasing === v.id || isPurchased}
                    onClick={() => !isPurchased && handlePurchase(v.id, v)}
                    className={`w-full py-3.5 rounded-[16px] font-bold text-[14px] flex items-center justify-center gap-2 transition-all ${
                      isPurchased
                        ? "bg-[#388872]/10 text-[#388872] border border-[#388872]/30"
                        : `text-white shadow-sm`
                    }`}
                    style={!isPurchased ? { background: style.gradient } : undefined}
                  >
                    {isPurchased ? (
                      <><CheckCircle2 className="w-4 h-4" />Purchased · View in Wallet</>
                    ) : purchasing === v.id ? (
                      <><div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />Processing...</>
                    ) : (
                      <><Ticket className="w-4 h-4" />Buy for {formatRp(v.price)}</>
                    )}
                  </button>

                  {isPurchased && (
                    <Link href="/vouchers/wallet">
                      <button data-testid={`link-wallet-${v.id}`} className="w-full mt-2 flex items-center justify-center gap-1 text-primary text-[13px] font-semibold">
                        Go to Wallet <ChevronRight className="w-4 h-4" />
                      </button>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

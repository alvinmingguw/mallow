import { useState } from "react";
import { Link } from "wouter";
import { Ticket, CheckCircle2, Wallet, ChevronRight, Shield } from "lucide-react";
import { vouchers, myVouchers } from "@/data/vouchers";
import { useToast } from "@/hooks/use-toast";

const formatRp = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

const voucherGradients: Record<string, string> = {
  blue: "linear-gradient(135deg, #1a6fd8 0%, #3483E9 100%)",
  orange: "linear-gradient(135deg, #E8620A 0%, #F9903D 100%)",
  yellow: "linear-gradient(135deg, #e8a800 0%, #FFC533 100%)",
  teal: "linear-gradient(135deg, #2d7d67 0%, #388872 100%)",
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

  const activeVoucherCount = myVouchers.filter(v => !v.used).length;

  return (
    <div className="mobile-scroll overflow-y-auto h-full bg-background">
      {/* Header */}
      <div className="voucher-gradient px-4 pt-12 pb-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-2 right-6 w-28 h-28 rounded-full bg-white blur-2xl" />
        </div>
        <div className="relative flex items-center justify-between">
          <div>
            <h1 className="text-white font-bold text-[22px]">Voucher Shop</h1>
            <p className="text-white/80 text-[13px] mt-0.5">Save more with e-vouchers</p>
          </div>
          <Link href="/vouchers/wallet">
            <button data-testid="link-my-wallet" className="flex items-center gap-2 bg-white/20 px-3 py-2 rounded-full border border-white/30">
              <Wallet className="w-4 h-4 text-white" />
              <span className="text-white text-[13px] font-bold">{activeVoucherCount}</span>
            </button>
          </Link>
        </div>

        {/* Stats */}
        <div className="flex gap-3 mt-4">
          {[
            { label: "Options", value: vouchers.length },
            { label: "Max Saving", value: "10%" },
            { label: "Partner Malls", value: 4 },
          ].map(({ label, value }) => (
            <div key={label} className="flex-1 bg-white/15 rounded-[14px] p-3 text-center border border-white/20">
              <p className="text-white font-extrabold text-[16px]">{value}</p>
              <p className="text-white/70 text-[11px]">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust badges */}
      <div className="mx-4 mt-4 flex gap-3">
        <div className="flex-1 flex items-center gap-2 bg-card rounded-[14px] p-3 border border-card-border">
          <Shield className="w-4 h-4 text-[#388872] flex-shrink-0" />
          <span className="text-[12px] text-muted-foreground font-semibold">Secure Payment</span>
        </div>
        <div className="flex-1 flex items-center gap-2 bg-card rounded-[14px] p-3 border border-card-border">
          <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
          <span className="text-[12px] text-muted-foreground font-semibold">Instant Delivery</span>
        </div>
      </div>

      {/* Vouchers */}
      <div className="px-4 mt-4 pb-4">
        <h2 className="font-bold text-[16px] text-foreground mb-3">Available Vouchers</h2>
        <div className="flex flex-col gap-5">
          {vouchers.map((v) => {
            const saving = v.value - v.price;
            const isPurchased = purchased.includes(v.id);
            return (
              <div key={v.id} data-testid={`card-voucher-${v.id}`} className="rounded-[20px] overflow-hidden shadow-sm">
                {/* Voucher Header */}
                <div
                  className="p-5 relative"
                  style={{ background: voucherGradients[v.color] || voucherGradients.blue }}
                >
                  {v.popular && (
                    <div className="absolute top-3 right-4 flex items-center gap-1 bg-white/20 px-2.5 py-1 rounded-full">
                      <span className="text-white text-[10px] font-extrabold">POPULAR</span>
                    </div>
                  )}
                  <span className="text-white/75 text-[11px] font-bold uppercase tracking-wide">{v.mall}</span>
                  <p className="text-white/80 text-[14px] font-semibold mt-0.5">{v.title}</p>
                  <p className="text-white font-extrabold text-[28px] leading-tight mt-0.5">{formatRp(v.value)}</p>
                  <p className="text-white/70 text-[12px] mt-1">Valid for {v.validityDays} days</p>

                  {/* Decorative circle */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-20 h-20 bg-white/10 rounded-full flex items-center justify-center">
                    <Ticket className="w-8 h-8 text-white/40" />
                  </div>
                </div>

                {/* Ticket perforation */}
                <div className="bg-background flex items-center h-4 relative">
                  <div className="absolute -left-3 w-6 h-6 rounded-full bg-background" />
                  <div className="flex-1 border-t-2 border-dashed border-card-border mx-6" />
                  <div className="absolute -right-3 w-6 h-6 rounded-full bg-background" />
                </div>

                {/* Voucher Footer */}
                <div className="bg-card border border-t-0 border-card-border rounded-b-[20px] p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-[12px] text-muted-foreground font-semibold">You pay</p>
                      <p className="text-[22px] font-extrabold text-foreground">{formatRp(v.price)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[12px] text-muted-foreground font-semibold">You save</p>
                      <p className="text-[20px] font-extrabold text-[#388872]">{formatRp(saving)}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-wrap mb-3">
                    {v.categories.map((cat) => (
                      <span key={cat} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">{cat}</span>
                    ))}
                  </div>

                  <p className="text-[12px] text-muted-foreground mb-3 leading-relaxed">{v.description}</p>

                  <button
                    data-testid={`button-buy-${v.id}`}
                    disabled={purchasing === v.id || isPurchased}
                    onClick={() => !isPurchased && handlePurchase(v.id, v)}
                    className={`w-full py-3.5 rounded-[14px] font-bold text-[14px] flex items-center justify-center gap-2 transition-all ${
                      isPurchased
                        ? "bg-[#388872]/10 text-[#388872] border border-[#388872]/30"
                        : "bg-primary text-white shadow-sm"
                    }`}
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

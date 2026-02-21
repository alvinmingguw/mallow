import { useState } from "react";
import { Link } from "wouter";
import { Tag, CheckCircle2, Wallet, ChevronRight, Gift, Shield, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { vouchers, myVouchers } from "@/data/vouchers";
import { useToast } from "@/hooks/use-toast";

const formatRp = (n: number) =>
  `Rp ${n.toLocaleString("id-ID")}`;

const colorMap: Record<string, string> = {
  blue: "from-sky-400 to-blue-600",
  orange: "from-orange-400 to-primary",
  yellow: "from-amber-400 to-yellow-500",
  teal: "from-teal-400 to-cyan-600",
};

const savingAmount = (v: typeof vouchers[0]) => v.value - v.price;

export default function VoucherShop() {
  const { toast } = useToast();
  const [purchasing, setPurchasing] = useState<string | null>(null);
  const [purchased, setPurchased] = useState<string[]>([]);

  const handlePurchase = (voucherId: string, voucher: typeof vouchers[0]) => {
    setPurchasing(voucherId);
    setTimeout(() => {
      setPurchased((prev) => [...prev, voucherId]);
      setPurchasing(null);
      toast({
        title: "Voucher purchased",
        description: `${voucher.title} (${formatRp(voucher.value)}) has been added to your wallet.`,
      });
    }, 1500);
  };

  return (
    <div className="pb-20 mobile-scroll overflow-y-auto h-full">
      {/* Header */}
      <div className="brand-gradient px-4 pt-12 pb-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-2 right-6 w-28 h-28 rounded-full bg-white/30 blur-2xl" />
        </div>
        <div className="relative">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-white font-bold text-2xl">Voucher Shop</h1>
              <p className="text-white/80 text-sm mt-0.5">Save more with e-vouchers</p>
            </div>
            <Link href="/vouchers/wallet">
              <button data-testid="link-my-wallet" className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-xl">
                <Wallet className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-semibold">{myVouchers.filter(v => !v.used).length}</span>
              </button>
            </Link>
          </div>

          {/* Stats Row */}
          <div className="flex gap-4 mt-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 flex-1 text-center">
              <p className="text-white font-bold text-lg">{vouchers.length}</p>
              <p className="text-white/70 text-xs">Options</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 flex-1 text-center">
              <p className="text-white font-bold text-lg">Up to 10%</p>
              <p className="text-white/70 text-xs">Savings</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 flex-1 text-center">
              <p className="text-white font-bold text-lg">4</p>
              <p className="text-white/70 text-xs">Malls</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="px-4 mt-4 flex gap-3">
        <div className="flex-1 flex items-center gap-2 bg-card rounded-xl p-3 border border-card-border">
          <Shield className="w-4 h-4 text-emerald-500 flex-shrink-0" />
          <span className="text-xs text-muted-foreground font-medium">Secure Payment</span>
        </div>
        <div className="flex-1 flex items-center gap-2 bg-card rounded-xl p-3 border border-card-border">
          <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0" />
          <span className="text-xs text-muted-foreground font-medium">Instant Delivery</span>
        </div>
      </div>

      {/* Voucher Cards */}
      <div className="px-4 mt-4">
        <h2 className="font-bold text-foreground mb-3">Available Vouchers</h2>
        <div className="flex flex-col gap-4">
          {vouchers.map((v) => {
            const saving = savingAmount(v);
            const isPurchased = purchased.includes(v.id);
            return (
              <div key={v.id} data-testid={`card-voucher-${v.id}`} className="rounded-2xl overflow-hidden shadow-sm">
                {/* Voucher Visual */}
                <div className={`bg-gradient-to-r ${colorMap[v.color] || "from-gray-400 to-gray-600"} p-5 relative`}>
                  <div className="absolute right-0 top-0 bottom-0 flex items-center pr-4">
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                      <Gift className="w-8 h-8 text-white/60" />
                    </div>
                  </div>
                  <Badge className="bg-white/20 text-white border-0 text-xs mb-2">{v.mall}</Badge>
                  {v.popular && (
                    <div className="absolute top-3 right-16 flex items-center gap-1 bg-amber-400/30 px-2 py-0.5 rounded-full">
                      <Star className="w-3 h-3 text-white fill-white" />
                      <span className="text-white text-[10px] font-bold">POPULAR</span>
                    </div>
                  )}
                  <p className="text-white/80 text-sm font-medium">{v.title}</p>
                  <p className="text-white font-bold text-3xl mt-1">{formatRp(v.value)}</p>
                  <p className="text-white/70 text-xs mt-1">Valid for {v.validityDays} days</p>
                </div>

                {/* Dotted Separator */}
                <div className="bg-card border-x border-card-border flex items-center px-4">
                  <div className="w-4 h-4 bg-background rounded-full -ml-6 flex-shrink-0 border border-card-border" />
                  <div className="flex-1 border-t-2 border-dashed border-card-border mx-2" />
                  <div className="w-4 h-4 bg-background rounded-full -mr-6 flex-shrink-0 border border-card-border" />
                </div>

                {/* Voucher Details */}
                <div className="bg-card border border-t-0 border-card-border rounded-b-2xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground">You pay</p>
                      <p className="text-xl font-bold text-foreground">{formatRp(v.price)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">You save</p>
                      <p className="text-lg font-bold text-emerald-600">{formatRp(saving)}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-wrap mb-3">
                    {v.categories.map((cat) => (
                      <Badge key={cat} className="bg-muted text-muted-foreground border-0 text-xs font-normal">{cat}</Badge>
                    ))}
                  </div>

                  <p className="text-xs text-muted-foreground mb-3">{v.description}</p>

                  <Button
                    data-testid={`button-buy-${v.id}`}
                    className="w-full"
                    disabled={purchasing === v.id || isPurchased}
                    onClick={() => !isPurchased && handlePurchase(v.id, v)}
                    variant={isPurchased ? "outline" : "default"}
                  >
                    {isPurchased ? (
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        Purchased - View in Wallet
                      </span>
                    ) : purchasing === v.id ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Tag className="w-4 h-4" />
                        Buy for {formatRp(v.price)}
                      </span>
                    )}
                  </Button>

                  {isPurchased && (
                    <Link href="/vouchers/wallet">
                      <button data-testid={`link-wallet-${v.id}`} className="w-full mt-2 flex items-center justify-center gap-1 text-primary text-sm font-medium">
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

      <div className="h-4" />
    </div>
  );
}

import { useState } from "react";
import { Link } from "wouter";
import { Wallet, QrCode, CheckCircle2, Clock, Tag, ChevronRight, Plus, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { myVouchers } from "@/data/vouchers";
import { useToast } from "@/hooks/use-toast";

const formatRp = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

const colorMap: Record<string, string> = {
  blue: "from-sky-400 to-blue-600",
  orange: "from-orange-400 to-primary",
  yellow: "from-amber-400 to-yellow-500",
  teal: "from-teal-400 to-cyan-600",
};

export default function VoucherWallet() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"active" | "used">("active");
  const [selectedVoucher, setSelectedVoucher] = useState<typeof myVouchers[0] | null>(null);

  const active = myVouchers.filter((v) => !v.used);
  const used = myVouchers.filter((v) => v.used);
  const displayed = activeTab === "active" ? active : used;

  const totalValue = active.reduce((sum, v) => sum + v.value, 0);

  const handleRedeem = (voucher: typeof myVouchers[0]) => {
    toast({
      title: "Voucher ready to use",
      description: `Show QR code to cashier to redeem ${formatRp(voucher.value)}.`,
    });
  };

  if (selectedVoucher) {
    return (
      <div className="h-full flex flex-col pb-20">
        {/* QR Display */}
        <div className={`bg-gradient-to-br ${colorMap[selectedVoucher.color] || "from-gray-400 to-gray-600"} px-4 pt-12 pb-8 text-center`}>
          <button
            data-testid="button-close-qr"
            onClick={() => setSelectedVoucher(null)}
            className="absolute top-12 left-4 w-9 h-9 bg-white/20 rounded-full flex items-center justify-center"
          >
            <span className="text-white text-lg">✕</span>
          </button>
          <h2 className="text-white font-bold text-xl mb-1">{selectedVoucher.title}</h2>
          <p className="text-white/80 text-sm mb-1">{formatRp(selectedVoucher.value)}</p>
          <p className="text-white/70 text-xs">{selectedVoucher.mall}</p>
        </div>

        <div className="flex-1 px-6 -mt-6 flex flex-col items-center">
          {/* QR Code Area */}
          <div className="bg-card rounded-2xl p-5 w-full shadow-lg border border-card-border">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-white p-4 rounded-xl">
                {/* Mock QR Code SVG */}
                <svg width="160" height="160" viewBox="0 0 160 160" data-testid="qr-code">
                  <rect width="160" height="160" fill="white" />
                  {/* QR pattern simulation */}
                  {[
                    [0,0,7,7], [10,0,7,7], [0,10,7,7],
                    [2,2,3,3], [12,2,3,3], [2,12,3,3],
                    [5,5,1,1], [7,1,1,3], [1,7,3,1],
                    [5,2,2,1], [2,5,1,2], [8,6,4,2],
                    [6,8,2,4], [10,8,5,2], [8,10,2,5],
                  ].map(([x, y, w, h], i) => (
                    <rect key={i} x={x * 10 + 5} y={y * 10 + 5} width={w * 10} height={h * 10} fill="#1A1A2E" />
                  ))}
                  {/* Random dots for realism */}
                  {Array.from({ length: 30 }, (_, i) => (
                    <rect key={`d${i}`} x={Math.floor((i * 37 % 14) * 10) + 5} y={Math.floor((i * 23 % 14) * 10) + 5} width="10" height="10" fill={i % 3 === 0 ? "#1A1A2E" : "transparent"} />
                  ))}
                </svg>
              </div>
            </div>

            <div className="text-center mb-4">
              <p className="font-mono text-sm font-bold tracking-wider text-foreground">{selectedVoucher.code}</p>
              <p className="text-xs text-muted-foreground mt-1">Show this code to the cashier</p>
            </div>

            <div className="flex items-center justify-between bg-muted rounded-xl p-3">
              <div>
                <p className="text-xs text-muted-foreground">Expires</p>
                <p className="font-semibold text-sm text-foreground">{selectedVoucher.expiryDate}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Value</p>
                <p className="font-bold text-primary">{formatRp(selectedVoucher.value)}</p>
              </div>
            </div>
          </div>

          <Button
            data-testid="button-redeem-voucher"
            className="w-full mt-4"
            onClick={() => handleRedeem(selectedVoucher)}
          >
            <QrCode className="w-4 h-4 mr-2" />
            Redeem Now
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 mobile-scroll overflow-y-auto h-full">
      {/* Header */}
      <div className="brand-gradient px-4 pt-12 pb-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-2 right-6 w-28 h-28 rounded-full bg-white/30 blur-2xl" />
        </div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-white font-bold text-2xl">My Wallet</h1>
              <p className="text-white/80 text-sm">Your e-vouchers</p>
            </div>
            <Link href="/vouchers">
              <button data-testid="link-buy-more" className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-xl">
                <Plus className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">Buy</span>
              </button>
            </Link>
          </div>

          {/* Total Value Card */}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <p className="text-white/70 text-sm">Total wallet value</p>
            <p className="text-white font-bold text-3xl mt-1">{formatRp(totalValue)}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-white/20 text-white border-0 text-xs">{active.length} active vouchers</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 mt-4">
        <div className="flex bg-muted rounded-xl p-1">
          <button
            data-testid="tab-active"
            onClick={() => setActiveTab("active")}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === "active" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            Active ({active.length})
          </button>
          <button
            data-testid="tab-used"
            onClick={() => setActiveTab("used")}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === "used" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            Used ({used.length})
          </button>
        </div>
      </div>

      {/* Voucher List */}
      <div className="px-4 mt-4 flex flex-col gap-4">
        {displayed.length === 0 ? (
          <div className="text-center py-12">
            <Gift className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="font-semibold text-foreground">No vouchers here</p>
            <p className="text-muted-foreground text-sm mt-1">
              {activeTab === "active" ? "Purchase a voucher to get started" : "Your used vouchers will appear here"}
            </p>
            {activeTab === "active" && (
              <Link href="/vouchers">
                <Button data-testid="button-shop-now" size="sm" className="mt-4">Shop Now</Button>
              </Link>
            )}
          </div>
        ) : (
          displayed.map((v) => (
            <div
              key={v.id}
              data-testid={`voucher-${v.id}`}
              className={`rounded-2xl overflow-hidden ${v.used ? "opacity-60" : ""}`}
            >
              <div className={`bg-gradient-to-r ${colorMap[v.color] || "from-gray-400 to-gray-600"} p-4 flex items-center justify-between`}>
                <div>
                  <p className="text-white/80 text-xs">{v.title}</p>
                  <p className="text-white font-bold text-2xl">{formatRp(v.value)}</p>
                  <p className="text-white/70 text-xs">{v.mall}</p>
                </div>
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                  <QrCode className="w-7 h-7 text-white" />
                </div>
              </div>

              {/* Dotted separator */}
              <div className="bg-card border-x border-card-border flex items-center px-4">
                <div className="w-4 h-4 bg-background rounded-full -ml-6 flex-shrink-0 border border-card-border" />
                <div className="flex-1 border-t-2 border-dashed border-card-border mx-2" />
                <div className="w-4 h-4 bg-background rounded-full -mr-6 flex-shrink-0 border border-card-border" />
              </div>

              <div className="bg-card border border-t-0 border-card-border rounded-b-2xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Expires: {v.expiryDate}</span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{v.code}</span>
                </div>

                {v.used ? (
                  <div className="flex items-center gap-2 justify-center py-2">
                    <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground text-sm">Redeemed on {v.purchaseDate}</span>
                  </div>
                ) : (
                  <Button
                    data-testid={`button-use-${v.id}`}
                    size="sm"
                    className="w-full"
                    onClick={() => setSelectedVoucher(v)}
                  >
                    <QrCode className="w-3.5 h-3.5 mr-1.5" />
                    Show QR Code
                  </Button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="h-4" />
    </div>
  );
}

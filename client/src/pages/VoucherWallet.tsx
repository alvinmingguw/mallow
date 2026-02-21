import { useState } from "react";
import { Link } from "wouter";
import { Wallet, QrCode, CheckCircle2, Clock, Plus, ArrowLeft } from "lucide-react";
import { myVouchers } from "@/data/vouchers";
import { useToast } from "@/hooks/use-toast";

const formatRp = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

const voucherStyles: Record<string, {
  gradient: string;
  overlayGradient: string;
  image: string;
}> = {
  blue: {
    gradient: "linear-gradient(135deg, #1a6fd8 0%, #3483E9 100%)",
    overlayGradient: "linear-gradient(to top, rgba(16,32,53,0.95) 0%, rgba(52,131,233,0.4) 60%, transparent 100%)",
    image: "/images/mall-grand.png",
  },
  orange: {
    gradient: "linear-gradient(135deg, #E8620A 0%, #F9903D 100%)",
    overlayGradient: "linear-gradient(to top, rgba(200,70,0,0.95) 0%, rgba(249,144,61,0.45) 60%, transparent 100%)",
    image: "/images/mall-plaza.png",
  },
  yellow: {
    gradient: "linear-gradient(135deg, #e8a800 0%, #FFC533 100%)",
    overlayGradient: "linear-gradient(to top, rgba(140,90,0,0.95) 0%, rgba(255,197,51,0.45) 60%, transparent 100%)",
    image: "/images/mall-central.png",
  },
  teal: {
    gradient: "linear-gradient(135deg, #2d7d67 0%, #388872 100%)",
    overlayGradient: "linear-gradient(to top, rgba(16,32,53,0.95) 0%, rgba(56,136,114,0.45) 60%, transparent 100%)",
    image: "/images/mall-pondok.png",
  },
};

export default function VoucherWallet() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"active" | "used">("active");
  const [selectedVoucher, setSelectedVoucher] = useState<typeof myVouchers[0] | null>(null);

  const active = myVouchers.filter((v) => !v.used);
  const used = myVouchers.filter((v) => v.used);
  const displayed = activeTab === "active" ? active : used;
  const totalValue = active.reduce((sum, v) => sum + v.value, 0);

  const handleRedeem = () => {
    toast({ title: "Voucher ready", description: "Show QR code to cashier to redeem." });
  };

  /* ── QR Code Screen ── */
  if (selectedVoucher) {
    const style = voucherStyles[selectedVoucher.color] ?? voucherStyles.blue;
    return (
      <div className="h-full flex flex-col bg-background">
        {/* QR Header — photo + gradient */}
        <div className="relative h-52 overflow-hidden">
          <img src={style.image} alt={selectedVoucher.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: style.overlayGradient }} />
          <button
            data-testid="button-close-qr"
            onClick={() => setSelectedVoucher(null)}
            className="absolute top-12 left-4 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30"
          >
            <ArrowLeft className="w-4 h-4 text-white" />
          </button>
          <div className="absolute bottom-4 left-4 right-4 text-center">
            <p className="text-white/80 text-[14px] font-semibold">{selectedVoucher.title}</p>
            <p className="text-white font-extrabold text-[32px] leading-tight">{formatRp(selectedVoucher.value)}</p>
            <p className="text-white/70 text-[12px] mt-0.5">{selectedVoucher.mall}</p>
          </div>
        </div>

        <div className="flex-1 px-5 mt-4 overflow-y-auto mobile-scroll">
          <div className="bg-card rounded-[20px] shadow-md border border-card-border p-5">
            <div className="flex justify-center mb-5">
              <div className="bg-white p-4 rounded-[16px] shadow-sm border border-card-border">
                <svg width="160" height="160" viewBox="0 0 160 160" data-testid="qr-code">
                  <rect width="160" height="160" fill="white" />
                  {[
                    [0,0,7,7],[10,0,7,7],[0,10,7,7],[2,2,3,3],[12,2,3,3],[2,12,3,3],
                    [5,5,1,1],[7,1,1,3],[1,7,3,1],[5,2,2,1],[2,5,1,2],[8,6,4,2],
                    [6,8,2,4],[10,8,5,2],[8,10,2,5],
                  ].map(([x,y,w,h],i)=>(
                    <rect key={i} x={x*10+5} y={y*10+5} width={w*10} height={h*10} fill="#102035"/>
                  ))}
                  {Array.from({length:30},(_,i)=>(
                    <rect key={`d${i}`} x={Math.floor((i*37%14)*10)+5} y={Math.floor((i*23%14)*10)+5} width="10" height="10" fill={i%3===0?"#102035":"transparent"}/>
                  ))}
                </svg>
              </div>
            </div>

            <div className="text-center mb-4">
              <p className="font-mono text-[15px] font-extrabold tracking-widest text-foreground">{selectedVoucher.code}</p>
              <p className="text-[12px] text-muted-foreground mt-1">Show this QR code to the cashier</p>
            </div>

            <div className="flex items-center justify-between bg-muted rounded-[12px] p-3 mb-4">
              <div>
                <p className="text-[11px] text-muted-foreground font-semibold">Expires</p>
                <p className="font-bold text-[14px]">{selectedVoucher.expiryDate}</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-muted-foreground font-semibold">Value</p>
                <p className="font-extrabold text-[16px] text-primary">{formatRp(selectedVoucher.value)}</p>
              </div>
            </div>

            <button
              data-testid="button-redeem-voucher"
              onClick={handleRedeem}
              style={{ background: style.gradient }}
              className="w-full text-white py-3.5 rounded-[14px] font-bold text-[15px] flex items-center justify-center gap-2 shadow-sm"
            >
              <QrCode className="w-5 h-5" />
              Redeem Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Main Wallet Screen ── */
  return (
    <div className="mobile-scroll overflow-y-auto h-full bg-background">
      {/* Header */}
      <div className="voucher-gradient px-4 pt-12 pb-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-2 right-6 w-28 h-28 rounded-full bg-white blur-2xl" />
        </div>
        <div className="relative flex items-center justify-between mb-4">
          <div>
            <h1 className="text-white font-bold text-[22px]">My Wallet</h1>
            <p className="text-white/80 text-[13px]">Your e-vouchers</p>
          </div>
          <Link href="/vouchers">
            <button data-testid="link-buy-more" className="flex items-center gap-1.5 bg-white/20 px-3 py-2 rounded-full border border-white/30">
              <Plus className="w-4 h-4 text-white" />
              <span className="text-white text-[13px] font-bold">Buy</span>
            </button>
          </Link>
        </div>
        <div className="bg-white/15 rounded-[16px] p-4 border border-white/20">
          <p className="text-white/70 text-[12px] font-semibold">Total wallet value</p>
          <p className="text-white font-extrabold text-[28px] mt-0.5">{formatRp(totalValue)}</p>
          <span className="inline-block mt-2 text-white/80 text-[11px] font-semibold bg-white/15 px-3 py-1 rounded-full">
            {active.length} active voucher{active.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="mx-4 mt-4">
        <div className="flex bg-muted rounded-[14px] p-1">
          {(["active", "used"] as const).map((tab) => (
            <button
              key={tab}
              data-testid={`tab-${tab}`}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 rounded-[12px] text-[13px] font-bold transition-all ${
                activeTab === tab ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              {tab === "active" ? `Active (${active.length})` : `Used (${used.length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Voucher List */}
      <div className="px-4 mt-4 pb-4 flex flex-col gap-5">
        {displayed.length === 0 ? (
          <div className="text-center py-12">
            <Wallet className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="font-bold text-foreground">No vouchers here</p>
            <p className="text-muted-foreground text-[13px] mt-1">
              {activeTab === "active" ? "Purchase a voucher to get started" : "Used vouchers will appear here"}
            </p>
            {activeTab === "active" && (
              <Link href="/vouchers">
                <button data-testid="button-shop-now" className="mt-4 bg-primary text-white px-6 py-2.5 rounded-full font-bold text-[14px]">
                  Shop Now
                </button>
              </Link>
            )}
          </div>
        ) : (
          displayed.map((v) => {
            const style = voucherStyles[v.color] ?? voucherStyles.blue;
            return (
              <div
                key={v.id}
                data-testid={`voucher-${v.id}`}
                className={`rounded-[24px] overflow-hidden shadow-sm ${v.used ? "opacity-60" : ""}`}
              >
                {/* Photo + gradient hero — only for active; flat gradient for used */}
                {!v.used ? (
                  <div className="relative h-36">
                    <img src={style.image} alt={v.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0" style={{ background: style.overlayGradient }} />
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                      <div>
                        <p className="text-white/70 text-[11px] font-bold uppercase tracking-wider">{v.title}</p>
                        <p className="text-white font-extrabold text-[26px] leading-tight">{formatRp(v.value)}</p>
                        <p className="text-white/65 text-[11px]">{v.mall}</p>
                      </div>
                      <div className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center flex-shrink-0">
                        <QrCode className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 flex items-center justify-between" style={{ background: style.gradient }}>
                    <div>
                      <p className="text-white/75 text-[11px] font-semibold">{v.title}</p>
                      <p className="text-white font-extrabold text-[22px] leading-tight">{formatRp(v.value)}</p>
                      <p className="text-white/70 text-[11px] mt-0.5">{v.mall}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center border border-white/20">
                      <QrCode className="w-6 h-6 text-white" />
                    </div>
                  </div>
                )}

                {/* Ticket perforation */}
                <div className="bg-background flex items-center h-4 relative">
                  <div className="absolute -left-2.5 w-5 h-5 rounded-full bg-background" />
                  <div className="flex-1 border-t-2 border-dashed border-card-border mx-5" />
                  <div className="absolute -right-2.5 w-5 h-5 rounded-full bg-background" />
                </div>

                {/* Footer */}
                <div className="bg-card border border-t-0 border-card-border rounded-b-[24px] px-4 pb-4 pt-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-[12px] text-muted-foreground">Expires: {v.expiryDate}</span>
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">{v.code}</span>
                  </div>

                  {v.used ? (
                    <div className="flex items-center justify-center gap-2 py-2">
                      <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground text-[13px] font-semibold">Redeemed</span>
                    </div>
                  ) : (
                    <button
                      data-testid={`button-use-${v.id}`}
                      onClick={() => setSelectedVoucher(v)}
                      style={{ background: style.gradient }}
                      className="w-full text-white py-3 rounded-[14px] font-bold text-[13px] flex items-center justify-center gap-2 shadow-sm"
                    >
                      <QrCode className="w-4 h-4" />
                      Show QR Code
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

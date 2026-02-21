import { useState } from "react";
import { Link } from "wouter";
import { Search, Zap, TrendingUp, MapPin, Clock, Heart, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { promotions } from "@/data/promotions";
import {
  getRecommendedPromotions,
  getTrendingPromotions,
  defaultPreferences,
} from "@/lib/recommendations";
import { useToast } from "@/hooks/use-toast";

const tabConfig = [
  { id: "ai", label: "For You", icon: Zap },
  { id: "trending", label: "Trending", icon: TrendingUp },
  { id: "all", label: "All Deals", icon: null },
];

const badgeColors: Record<string, string> = {
  hot: "bg-[#E84040] text-white",
  new: "bg-[#388872] text-white",
  limited: "bg-[#FFC533] text-[#102035]",
  exclusive: "bg-purple-500 text-white",
};

const categories = ["All", "Beauty", "Fashion", "F&B", "Lifestyle", "Electronics"];

export default function Promotions() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("ai");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);

  const recommended = getRecommendedPromotions(defaultPreferences, promotions);
  const trending = getTrendingPromotions(promotions);

  const basePromos = activeTab === "ai" ? recommended : activeTab === "trending" ? trending : promotions;
  const filtered = basePromos.filter((p) => {
    const matchSearch = p.storeName.toLowerCase().includes(search.toLowerCase()) || p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || p.category === category;
    return matchSearch && matchCategory;
  });

  const handleSave = (id: string, title: string) => {
    const isSaved = saved.includes(id);
    setSaved((prev) => isSaved ? prev.filter((s) => s !== id) : [...prev, id]);
    toast({ title: isSaved ? "Removed" : "Saved", description: isSaved ? `"${title}" removed` : `"${title}" saved` });
  };

  return (
    <div className="mobile-scroll overflow-y-auto h-full bg-background">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 pt-10 pb-6 sticky top-0 z-40">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-[18px] font-bold text-foreground">Promotions</h1>
          <Button size="icon" variant="outline" data-testid="button-filter">
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
        </div>

        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-testid="input-search-promos"
            placeholder="Search promotions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-full bg-muted border-0"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-3">
          {tabConfig.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              data-testid={`tab-${id}`}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-bold transition-all ${
                activeTab === id ? "bg-primary text-white shadow-sm" : "bg-muted text-muted-foreground"
              }`}
            >
              {Icon && <Icon className="w-3.5 h-3.5" />}
              {label}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto mobile-scroll pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              data-testid={`category-${cat}`}
              onClick={() => setCategory(cat)}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-bold transition-all ${
                category === cat ? "bg-foreground text-background" : "bg-muted text-muted-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* AI Banner */}
      {activeTab === "ai" && (
        <div className="mx-4 mt-4 header-gradient rounded-[16px] p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-[12px] flex items-center justify-center flex-shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-[14px] text-white">AI-Powered Recommendations</p>
            <p className="text-[12px] text-white/75">Personalized for your preferences</p>
          </div>
          <span className="bg-[#FFC533] text-[#102035] text-[10px] font-extrabold px-2.5 py-1 rounded-full">SMART</span>
        </div>
      )}

      {/* Promotions */}
      <div className="px-4 mt-4 pb-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="font-bold">No promotions found</p>
            <p className="text-muted-foreground text-[13px] mt-1">Try different filters</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map((promo) => (
              <div key={promo.id} data-testid={`card-promotion-${promo.id}`} className="bg-card rounded-[16px] shadow-sm overflow-hidden">
                <div className="relative h-44">
                  <img src={promo.image} alt={promo.storeName} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102035]/75 via-transparent to-transparent" />
                  {promo.badge && (
                    <span className={`absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full uppercase ${badgeColors[promo.badge]}`}>
                      {promo.badge}
                    </span>
                  )}
                  <button
                    data-testid={`button-save-promo-${promo.id}`}
                    onClick={() => handleSave(promo.id, promo.title)}
                    className="absolute top-3 right-3 w-9 h-9 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20"
                  >
                    <Heart className={`w-4 h-4 ${saved.includes(promo.id) ? "text-[#E84040] fill-[#E84040]" : "text-white"}`} />
                  </button>
                  <div className="absolute bottom-3 left-3">
                    <span className="bg-white text-[#102035] text-[14px] font-extrabold px-3 py-1.5 rounded-full inline-block shadow-sm">
                      {promo.discount}
                    </span>
                  </div>
                </div>

                <Link href={`/store/${promo.storeId}`}>
                  <div className="p-4 cursor-pointer">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-[15px] text-foreground">{promo.title}</p>
                        <p className="text-muted-foreground text-[13px]">{promo.storeName}</p>
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-muted text-muted-foreground flex-shrink-0">{promo.category}</span>
                    </div>
                    <p className="text-[12px] text-muted-foreground leading-relaxed line-clamp-2">{promo.description}</p>
                    <div className="flex items-center gap-4 mt-3 pt-3 border-t border-card-border">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                        <span className="text-[12px] text-muted-foreground">{promo.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#E84040]" />
                        <span className="text-[12px] text-[#E84040] font-semibold">Until {promo.validUntil}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

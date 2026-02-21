import { useState } from "react";
import { Link } from "wouter";
import { Search, Zap, TrendingUp, MapPin, Clock, Heart, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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
  { id: "all", label: "All", icon: null },
];

const badgeColors: Record<string, string> = {
  hot: "bg-red-500 text-white",
  new: "bg-emerald-500 text-white",
  limited: "bg-amber-500 text-white",
  exclusive: "bg-purple-500 text-white",
};

const categories = ["All", "Fashion", "F&B", "Electronics", "Lifestyle"];

export default function Promotions() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("ai");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);

  const recommended = getRecommendedPromotions(defaultPreferences, promotions);
  const trending = getTrendingPromotions(promotions);

  const basePromos =
    activeTab === "ai" ? recommended : activeTab === "trending" ? trending : promotions;

  const filtered = basePromos.filter((p) => {
    const matchSearch =
      p.storeName.toLowerCase().includes(search.toLowerCase()) ||
      p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || p.category === category;
    return matchSearch && matchCategory;
  });

  const handleSave = (id: string, title: string) => {
    const isSaved = saved.includes(id);
    setSaved((prev) => isSaved ? prev.filter((s) => s !== id) : [...prev, id]);
    toast({
      title: isSaved ? "Removed" : "Saved",
      description: isSaved ? `"${title}" removed from saved` : `"${title}" saved to your list`,
    });
  };

  return (
    <div className="pb-20 mobile-scroll overflow-y-auto h-full">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 pt-10 pb-4 sticky top-0 z-40">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold">Promotions</h1>
          <Button size="icon" variant="outline" data-testid="button-filter">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-testid="input-search-promos"
            placeholder="Search promotions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-3">
          {tabConfig.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              data-testid={`tab-${id}`}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeTab === id ? "bg-primary text-white" : "bg-muted text-muted-foreground"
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
              className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                category === cat
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* AI Banner */}
      {activeTab === "ai" && (
        <div className="mx-4 mt-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-4 flex items-center gap-3 border border-primary/20">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm text-foreground">AI-Powered Recommendations</p>
            <p className="text-xs text-muted-foreground">Personalized based on your shopping preferences</p>
          </div>
          <Badge className="bg-primary text-white border-0 text-xs">Smart</Badge>
        </div>
      )}

      {/* Promotions Grid */}
      <div className="px-4 mt-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="font-semibold">No promotions found</p>
            <p className="text-muted-foreground text-sm mt-1">Try different filters</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map((promo) => (
              <Card
                key={promo.id}
                data-testid={`card-promotion-${promo.id}`}
                className="hover-elevate cursor-pointer overflow-visible"
              >
                <CardContent className="p-0">
                  <div className="relative h-40">
                    <img
                      src={promo.image}
                      alt={promo.storeName}
                      className="w-full h-full object-cover rounded-t-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-t-xl" />
                    {promo.badge && (
                      <span className={`absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full uppercase ${badgeColors[promo.badge]}`}>
                        {promo.badge}
                      </span>
                    )}
                    <button
                      data-testid={`button-save-promo-${promo.id}`}
                      onClick={(e) => { e.preventDefault(); handleSave(promo.id, promo.title); }}
                      className="absolute top-3 right-3 w-8 h-8 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center"
                    >
                      <Heart className={`w-4 h-4 ${saved.includes(promo.id) ? "text-red-400 fill-red-400" : "text-white"}`} />
                    </button>
                    <div className="absolute bottom-3 left-3">
                      <p className="text-white font-bold text-2xl">{promo.discount}</p>
                    </div>
                  </div>

                  <Link href={`/store/${promo.storeId}`}>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-sm text-foreground">{promo.title}</p>
                          <p className="text-muted-foreground text-sm mt-0.5">{promo.storeName}</p>
                        </div>
                        <Badge className="bg-muted text-muted-foreground border-0 text-xs flex-shrink-0">{promo.category}</Badge>
                      </div>

                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-2">{promo.description}</p>

                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{promo.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-red-400" />
                          <span className="text-xs text-red-500">Until {promo.validUntil}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <div className="h-4" />
    </div>
  );
}

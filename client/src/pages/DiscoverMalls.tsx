import { useState, useLayoutEffect, useRef } from "react";
import { Link } from "wouter";
import { Search, MapPin, Star, Clock, Car, Tag, ChevronRight, SlidersHorizontal, Store } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { malls } from "@/data/malls";

const filterOptions = [
  { id: "all", label: "All" },
  { id: "nearby", label: "Nearby" },
  { id: "parking", label: "Has Parking" },
  { id: "promotions", label: "Promotions" },
];

const mallAccentColors = ["#3483E9", "#F9903D", "#388872", "#FFC533"];

export default function DiscoverMalls() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const motionFilter=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const root=motionFilter.current,marker=root?.querySelector<HTMLElement>(".mallow-motion-marker");
    if(!root||!marker)return;
    const refresh=()=>{const button=root.querySelector<HTMLElement>("[aria-pressed=true]");if(!button)return;const a=root.getBoundingClientRect(),b=button.getBoundingClientRect();marker.style.width=b.width+"px";marker.style.transform="translate("+(b.left-a.left+root.scrollLeft-root.clientLeft)+"px,"+(b.bottom-a.top+root.scrollTop-root.clientTop-2)+"px)";marker.hidden=false};
    refresh();const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(refresh):null;observer?.observe(root);root.querySelectorAll("button").forEach(button=>observer?.observe(button));
    return()=>observer?.disconnect();
  },[activeFilter]);

  const filtered = malls.filter((mall) => {
    const matchSearch =
      mall.name.toLowerCase().includes(search.toLowerCase()) ||
      mall.location.toLowerCase().includes(search.toLowerCase());
    if (!matchSearch) return false;
    if (activeFilter === "nearby") return mall.distanceKm < 3;
    if (activeFilter === "parking") return mall.parkingAvailable;
    if (activeFilter === "promotions") return mall.promotionsCount > 5;
    return true;
  });

  return (
    <div className="mobile-scroll overflow-y-auto h-full bg-background">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 pt-10 pb-6 sticky top-0 z-40">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-[18px] font-bold text-foreground">Discover Malls</h1>
            <p className="text-muted-foreground text-[13px]">{malls.length} partner malls near you</p>
          </div>
          <Button size="icon" variant="outline" data-testid="button-filter-advanced">
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-testid="input-search-malls"
            placeholder="Search malls, locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-full bg-muted border-0"
          />
        </div>

        {/* Filter chips */}
        <div ref={motionFilter} className="mallow-motion-tabs flex gap-2 mt-3 overflow-x-auto mobile-scroll pb-1">
          {filterOptions.map((filter) => (
            <button
              key={filter.id}
              aria-pressed={activeFilter===filter.id} data-testid={`filter-${filter.id}`}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
                activeFilter === filter.id
                  ? "bg-primary text-white shadow-sm"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {filter.label}
            </button>
          ))}
          <span className="mallow-motion-marker" aria-hidden="true" hidden />
        </div>
      </div>

      {/* Map Preview Banner */}
      <div className="mx-4 mt-4 relative h-32 bg-gradient-to-br from-primary/15 to-primary/5 rounded-[16px] overflow-hidden border border-primary/20">
        <div className="absolute inset-0 flex items-center justify-center flex-col gap-1.5">
          <div className="w-10 h-10 bg-primary/15 rounded-full flex items-center justify-center">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <p className="text-sm font-bold text-foreground">View Map</p>
          <p className="text-xs text-muted-foreground">See all {malls.length} malls on map</p>
        </div>
        {[
          { top: "20%", left: "15%", color: "#3483E9", delay: "0s" },
          { top: "35%", right: "20%", color: "#F9903D", delay: "0.5s" },
          { bottom: "25%", left: "40%", color: "#388872", delay: "1s" },
        ].map((dot, i) => (
          <div
            key={i}
            className="absolute w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ ...dot, backgroundColor: dot.color, animationDelay: dot.delay } as React.CSSProperties}
          />
        ))}
        <Link href="/map">
          <div className="absolute inset-0 cursor-pointer" data-testid="button-view-map" />
        </Link>
      </div>

      {/* Mall List */}
      <div className="px-4 mt-4 flex flex-col gap-3 pb-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-foreground font-bold">No malls found</p>
            <p className="text-muted-foreground text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          filtered.map((mall, idx) => (
            <Link key={mall.id} href={`/mall/${mall.id}`}>
              <div
                data-testid={`card-mall-${mall.id}`}
                className="bg-card rounded-[16px] shadow-sm cursor-pointer hover-elevate overflow-hidden"
              >
                <div className="relative h-44">
                  <img src={mall.image} alt={mall.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${mall.parkingAvailable ? "bg-[#388872] text-white" : "bg-[#E84040] text-white"}`}>
                      {mall.parkingAvailable ? `${mall.parkingSlots} parking` : "Full"}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-bold text-[17px] leading-tight">{mall.name}</h3>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-white/80" />
                      <span className="text-white/80 text-[12px]">{mall.location} · {mall.distance}</span>
                    </div>
                  </div>
                </div>

                <div
                  className="p-4"
                  style={{ borderLeft: `4px solid ${mallAccentColors[idx % mallAccentColors.length]}` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#FFC533] fill-[#FFC533]" />
                        <span className="text-[13px] font-bold">{mall.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-[13px] text-muted-foreground">{mall.openingHours}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <Store className="w-3.5 h-3.5 text-primary" />
                      <span className="text-[12px] text-muted-foreground">{mall.totalStores} stores</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-primary" />
                      <span className="text-[12px] text-muted-foreground">{mall.promotionsCount} promos</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

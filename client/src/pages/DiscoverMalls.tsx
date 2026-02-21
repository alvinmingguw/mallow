import { useState } from "react";
import { Link } from "wouter";
import { Search, MapPin, Star, Clock, Car, Tag, Filter, ChevronRight, SlidersHorizontal, Store } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { malls } from "@/data/malls";

const filterOptions = [
  { id: "all", label: "All" },
  { id: "nearby", label: "Nearby" },
  { id: "parking", label: "Has Parking" },
  { id: "promotions", label: "Promotions" },
];

export default function DiscoverMalls() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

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
    <div className="pb-20 mobile-scroll overflow-y-auto h-full">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 pt-10 pb-4 sticky top-0 z-40">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-foreground">Discover Malls</h1>
            <p className="text-muted-foreground text-sm">{malls.length} partner malls near you</p>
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
            className="pl-9"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 mt-3 overflow-x-auto mobile-scroll pb-1">
          {filterOptions.map((filter) => (
            <button
              key={filter.id}
              data-testid={`filter-${filter.id}`}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === filter.id
                  ? "bg-primary text-white shadow-sm"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Preview Banner */}
      <div className="mx-4 mt-4 relative h-36 bg-gradient-to-br from-secondary/20 to-primary/10 rounded-2xl overflow-hidden border border-card-border">
        <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <MapPin className="w-6 h-6 text-primary" />
          </div>
          <p className="text-sm font-medium text-foreground">View on Map</p>
          <p className="text-xs text-muted-foreground">See all {malls.length} malls nearby</p>
        </div>
        <div className="absolute top-4 left-4 w-3 h-3 bg-primary rounded-full animate-pulse" />
        <div className="absolute top-8 right-10 w-2 h-2 bg-secondary rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
        <div className="absolute bottom-6 left-16 w-2 h-2 bg-amber-500 rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
        <Link href="/map">
          <div className="absolute inset-0 cursor-pointer" data-testid="button-view-map" />
        </Link>
      </div>

      {/* Mall List */}
      <div className="px-4 mt-4 flex flex-col gap-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-foreground font-semibold">No malls found</p>
            <p className="text-muted-foreground text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          filtered.map((mall) => (
            <Link key={mall.id} href={`/mall/${mall.id}`}>
              <Card data-testid={`card-mall-${mall.id}`} className="cursor-pointer hover-elevate">
                <CardContent className="p-0">
                  <div className="relative h-44">
                    <img
                      src={mall.image}
                      alt={mall.name}
                      className="w-full h-full object-cover rounded-t-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-t-xl" />
                    <div className="absolute top-3 right-3">
                      <Badge className={`text-xs ${mall.parkingAvailable ? "bg-emerald-500 text-white border-0" : "bg-red-500 text-white border-0"}`}>
                        {mall.parkingAvailable ? `${mall.parkingSlots} parking` : "Parking full"}
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-white font-bold text-lg leading-tight">{mall.name}</h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-white/80" />
                        <span className="text-white/80 text-xs">{mall.location} · {mall.distance}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                          <span className="text-sm font-semibold">{mall.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{mall.openingHours}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>

                    <div className="flex gap-2 mt-3 flex-wrap">
                      {mall.tags.map((tag) => (
                        <Badge key={tag} className="text-xs bg-muted text-muted-foreground border-0 font-normal">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 mt-3 pt-3 border-t border-card-border">
                      <div className="flex items-center gap-1.5">
                        <Store className="w-3.5 h-3.5 text-secondary" />
                        <span className="text-xs text-muted-foreground">{mall.totalStores} stores</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 text-primary" />
                        <span className="text-xs text-muted-foreground">{mall.promotionsCount} promotions</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{mall.floors} floors</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>

      <div className="h-4" />
    </div>
  );
}

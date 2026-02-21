import { useState } from "react";
import { Link } from "wouter";
import { Search, Layers, Navigation, Clock, ChevronRight, MapPin, Zap, ArrowLeft, Star, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { stores } from "@/data/stores";
import { malls } from "@/data/malls";

const currentMall = malls[0];
const mallStores = stores.filter((s) => s.mallId === currentMall.id);

const mapFloors = [
  { id: "GF", label: "GF" },
  { id: "L1", label: "L1" },
  { id: "L2", label: "L2" },
  { id: "L3", label: "L3" },
];

const mapRooms: { id: string; x: number; y: number; w: number; h: number; label: string; type: string; floor: string }[] = [
  { id: "r1", x: 5, y: 5, w: 25, h: 20, label: "Starbucks", type: "fnb", floor: "GF" },
  { id: "r2", x: 35, y: 5, w: 30, h: 20, label: "Atrium", type: "common", floor: "GF" },
  { id: "r3", x: 70, y: 5, w: 25, h: 20, label: "Kopi Kenangan", type: "fnb", floor: "GF" },
  { id: "r4", x: 5, y: 35, w: 20, h: 25, label: "H&M", type: "fashion", floor: "L2" },
  { id: "r5", x: 30, y: 35, w: 40, h: 25, label: "Main Corridor", type: "common", floor: "GF" },
  { id: "r6", x: 75, y: 35, w: 20, h: 25, label: "Zara", type: "fashion", floor: "L1" },
  { id: "r7", x: 5, y: 65, w: 25, h: 20, label: "Apple Store", type: "tech", floor: "L3" },
  { id: "r8", x: 35, y: 65, w: 30, h: 20, label: "Food Court", type: "fnb", floor: "GF" },
  { id: "r9", x: 70, y: 65, w: 25, h: 20, label: "Samsung", type: "tech", floor: "L3" },
];

const typeColors: Record<string, string> = {
  fnb: "#F7B731",
  fashion: "#29ABE2",
  tech: "#9B59B6",
  common: "#E8ECF0",
};

export default function MapNavigation() {
  const [activeFloor, setActiveFloor] = useState("GF");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStore, setSelectedStore] = useState<typeof stores[0] | null>(null);
  const [showRoute, setShowRoute] = useState(false);
  const [arMode, setArMode] = useState(false);

  const filteredStores = mallStores.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleNavigate = (store: typeof stores[0]) => {
    setSelectedStore(store);
    setShowRoute(true);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Top Bar */}
      <div className="bg-card border-b border-card-border px-4 pt-10 pb-3 z-40">
        <div className="flex items-center gap-3 mb-3">
          <Link href="/">
            <button data-testid="button-back-map" className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </button>
          </Link>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              data-testid="input-search-store"
              placeholder="Search store or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button
            size="icon"
            variant={arMode ? "default" : "outline"}
            onClick={() => setArMode(!arMode)}
            data-testid="button-ar-toggle"
            className="flex-shrink-0"
          >
            <Layers className="w-4 h-4" />
          </Button>
        </div>

        {/* Current Location Info */}
        <div className="flex items-center gap-2 px-1">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <p className="text-sm text-foreground font-medium">{currentMall.name}</p>
          <span className="text-muted-foreground text-xs">·</span>
          <p className="text-xs text-muted-foreground">Floor GF, Near Starbucks</p>
        </div>
      </div>

      {/* AR Mode Banner */}
      {arMode && (
        <div className="mx-4 mt-3 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl p-3 flex items-center gap-3 border border-primary/20">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">AR Wayfinding Active</p>
            <p className="text-xs text-muted-foreground">Point your camera to see AR directions</p>
          </div>
          <Badge className="bg-primary text-white border-0 text-xs">BETA</Badge>
        </div>
      )}

      {/* Floor Selector */}
      <div className="flex gap-2 px-4 pt-3 pb-2">
        {mapFloors.map((floor) => (
          <button
            key={floor.id}
            data-testid={`floor-${floor.id}`}
            onClick={() => setActiveFloor(floor.id)}
            className={`flex-shrink-0 w-10 h-10 rounded-xl text-sm font-semibold transition-all ${
              activeFloor === floor.id
                ? "bg-primary text-white shadow-sm"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {floor.label}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-1">
          {Object.entries(typeColors).filter(([k]) => k !== "common").map(([type, color]) => (
            <div key={type} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: color }} />
              <span className="text-[10px] text-muted-foreground capitalize">{type}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 mx-4 mb-2 bg-card border border-card-border rounded-2xl overflow-hidden relative">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
          {/* Background grid */}
          <defs>
            <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M 5 0 L 0 0 0 5" fill="none" stroke="hsl(210 20% 92%)" strokeWidth="0.2" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />

          {/* Map rooms */}
          {mapRooms.map((room) => (
            <g key={room.id} onClick={() => {
              const store = mallStores.find((s) => s.name === room.label);
              if (store) setSelectedStore(store);
            }}>
              <rect
                x={room.x}
                y={room.y}
                width={room.w}
                height={room.h}
                rx="1"
                fill={typeColors[room.type] || "#E8ECF0"}
                stroke="white"
                strokeWidth="0.5"
                opacity={0.8}
                className="cursor-pointer"
              />
              <text
                x={room.x + room.w / 2}
                y={room.y + room.h / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="2.5"
                fill={room.type === "common" ? "#6B7280" : "#1A1A2E"}
                fontWeight="600"
              >
                {room.label}
              </text>
            </g>
          ))}

          {/* Current position */}
          <circle cx="50" cy="48" r="2.5" fill="hsl(18 90% 55%)" stroke="white" strokeWidth="1" />
          <circle cx="50" cy="48" r="4" fill="hsl(18 90% 55%)" opacity="0.3">
            <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
          </circle>

          {/* Route line if navigating */}
          {showRoute && selectedStore && (
            <polyline
              points="50,48 35,42 20,38"
              fill="none"
              stroke="hsl(18 90% 55%)"
              strokeWidth="1"
              strokeDasharray="2,1.5"
              opacity="0.8"
            />
          )}

          {/* Destination pin */}
          {selectedStore && (
            <circle cx="20" cy="38" r="2" fill="hsl(199 70% 52%)" stroke="white" strokeWidth="0.8" />
          )}
        </svg>

        {/* Map Legend */}
        <div className="absolute top-3 left-3 bg-card/90 backdrop-blur-sm rounded-lg p-2 text-xs">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2 h-2 bg-primary rounded-full" />
            <span className="text-foreground font-medium">You</span>
          </div>
          {selectedStore && (
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-secondary rounded-full" />
              <span className="text-foreground">{selectedStore.name}</span>
            </div>
          )}
        </div>

        {showRoute && selectedStore && (
          <div className="absolute bottom-3 left-3 right-3 bg-card/95 backdrop-blur-sm rounded-xl p-3 border border-card-border">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-semibold">Navigating to {selectedStore.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">~3 min walk · {selectedStore.floor}</span>
                </div>
              </div>
              <button onClick={() => { setShowRoute(false); setSelectedStore(null); }}>
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Store Search Results / Selected Store */}
      {searchQuery && !selectedStore && (
        <div className="mx-4 mb-2 bg-card rounded-xl border border-card-border max-h-44 overflow-y-auto mobile-scroll">
          {filteredStores.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-4">No stores found</p>
          ) : (
            filteredStores.map((store) => (
              <button
                key={store.id}
                data-testid={`result-store-${store.id}`}
                onClick={() => handleNavigate(store)}
                className="w-full flex items-center gap-3 px-4 py-3 border-b border-card-border last:border-0 text-left"
              >
                <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{store.name}</p>
                  <p className="text-xs text-muted-foreground">{store.floor} · {store.category}</p>
                </div>
                <Navigation className="w-4 h-4 text-primary" />
              </button>
            ))
          )}
        </div>
      )}

      {/* Selected Store Detail */}
      {selectedStore && !showRoute && (
        <div className="mx-4 mb-2 bg-card rounded-xl border border-card-border p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
              <img src={selectedStore.image} alt={selectedStore.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm">{selectedStore.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{selectedStore.floor}</span>
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span className="text-xs font-medium">{selectedStore.rating}</span>
              </div>
            </div>
            <button onClick={() => setSelectedStore(null)}>
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <div className="flex gap-2 mt-3">
            <Button
              data-testid="button-navigate-store"
              size="sm"
              className="flex-1"
              onClick={() => setShowRoute(true)}
            >
              <Navigation className="w-3.5 h-3.5 mr-1.5" />
              Navigate
            </Button>
            <Link href={`/store/${selectedStore.id}`}>
              <Button data-testid="button-store-detail" size="sm" variant="outline">
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      )}

      <div className="pb-20" />
    </div>
  );
}

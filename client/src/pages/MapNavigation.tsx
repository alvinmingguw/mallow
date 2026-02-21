import { useState } from "react";
import { Link } from "wouter";
import { Search, Layers, Navigation, Clock, ChevronRight, MapPin, Zap, ArrowLeft, Star, X, Tag, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { stores } from "@/data/stores";
import { promotions } from "@/data/promotions";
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
  fnb: "#FFC533",
  fashion: "#3483E9",
  tech: "#9B59B6",
  common: "#E8ECF0",
};

const mockMenus: Record<string, { name: string; price: string; emoji: string }[]> = {
  "Starbucks": [
    { name: "Caramel Macchiato", price: "Rp 68.000", emoji: "☕" },
    { name: "Matcha Latte", price: "Rp 62.000", emoji: "🍵" },
    { name: "Cold Brew", price: "Rp 72.000", emoji: "🧊" },
    { name: "Croissant", price: "Rp 38.000", emoji: "🥐" },
  ],
  "Kopi Kenangan": [
    { name: "Kenangan Latte", price: "Rp 32.000", emoji: "☕" },
    { name: "Aren Latte", price: "Rp 35.000", emoji: "🧋" },
    { name: "Kopi Susu", price: "Rp 28.000", emoji: "🥛" },
    { name: "Sandwich", price: "Rp 25.000", emoji: "🥪" },
  ],
  "H&M": [
    { name: "Basic T-Shirt", price: "Rp 149.000", emoji: "👕" },
    { name: "Slim Jeans", price: "Rp 399.000", emoji: "👖" },
    { name: "Hoodie", price: "Rp 299.000", emoji: "🧥" },
    { name: "Sneakers", price: "Rp 449.000", emoji: "👟" },
  ],
  "Apple Store": [
    { name: "iPhone 16 Pro", price: "Rp 21.999.000", emoji: "📱" },
    { name: "MacBook Air M3", price: "Rp 19.499.000", emoji: "💻" },
    { name: "AirPods Pro", price: "Rp 4.299.000", emoji: "🎧" },
    { name: "Apple Watch S10", price: "Rp 8.999.000", emoji: "⌚" },
  ],
  "Samsung": [
    { name: "Galaxy S25 Ultra", price: "Rp 22.999.000", emoji: "📱" },
    { name: "Galaxy Tab S10", price: "Rp 13.999.000", emoji: "📟" },
    { name: "Galaxy Buds3", price: "Rp 2.499.000", emoji: "🎧" },
    { name: "Galaxy Watch 7", price: "Rp 4.499.000", emoji: "⌚" },
  ],
  "Food Court": [
    { name: "Nasi Goreng", price: "Rp 35.000", emoji: "🍛" },
    { name: "Mie Ayam", price: "Rp 28.000", emoji: "🍜" },
    { name: "Gado-gado", price: "Rp 25.000", emoji: "🥗" },
    { name: "Es Teh Manis", price: "Rp 10.000", emoji: "🧃" },
  ],
  "Zara": [
    { name: "Floral Dress", price: "Rp 599.000", emoji: "👗" },
    { name: "Blazer", price: "Rp 799.000", emoji: "🧥" },
    { name: "Ankle Boots", price: "Rp 899.000", emoji: "👢" },
    { name: "Leather Bag", price: "Rp 1.299.000", emoji: "👜" },
  ],
};

function isOpenNow(hours: string): boolean {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const [open, close] = hours.split(" - ").map((t) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + (m || 0);
  });
  return currentMinutes >= open && currentMinutes <= close;
}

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

  const handleRoomClick = (label: string) => {
    const store = mallStores.find((s) => s.name === label || s.name.startsWith(label));
    if (store) {
      setSelectedStore(store);
      setShowRoute(false);
    }
  };

  const storePromos = selectedStore
    ? promotions.filter((p) => selectedStore.promotionIds.includes(p.id))
    : [];
  const menu = selectedStore ? (mockMenus[selectedStore.name] ?? mockMenus[selectedStore.name.split(" ")[0]] ?? []) : [];

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Top Bar */}
      <div className="bg-card border-b border-card-border px-4 pt-10 pb-3 z-40">
        <div className="flex items-center gap-3 mb-3">
          <Link href="/">
            <button data-testid="button-back-map" className="w-9 h-9 bg-muted rounded-[12px] flex items-center justify-center flex-shrink-0">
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
              className="pl-9 rounded-full bg-muted border-0"
            />
          </div>
          <button
            data-testid="button-ar-toggle"
            onClick={() => setArMode(!arMode)}
            className={`flex-shrink-0 w-9 h-9 rounded-[12px] flex items-center justify-center border transition-all ${
              arMode ? "bg-primary text-white border-primary" : "bg-muted text-foreground border-card-border"
            }`}
          >
            <Layers className="w-4 h-4" />
          </button>
        </div>

        {/* Current Location */}
        <div className="flex items-center gap-2 px-1">
          <div className="w-2.5 h-2.5 bg-[#F9903D] rounded-full animate-pulse" />
          <p className="text-[13px] text-foreground font-semibold">{currentMall.name}</p>
          <span className="text-muted-foreground text-[12px]">·</span>
          <p className="text-[12px] text-muted-foreground">Floor GF, Near Starbucks</p>
        </div>
      </div>

      {/* AR Mode Banner */}
      {arMode && (
        <div className="mx-4 mt-3 header-gradient rounded-[16px] p-3 flex items-center gap-3">
          <div className="w-9 h-9 bg-white/20 rounded-[12px] flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-[13px] font-bold text-white">AR Wayfinding Active</p>
            <p className="text-[11px] text-white/75">Point your camera to see AR directions</p>
          </div>
          <span className="bg-[#FFC533] text-[#102035] text-[10px] font-extrabold px-2 py-0.5 rounded-full">BETA</span>
        </div>
      )}

      {/* Floor Selector */}
      <div className="flex items-center gap-2 px-4 pt-3 pb-2">
        {mapFloors.map((floor) => (
          <button
            key={floor.id}
            data-testid={`floor-btn-${floor.id}`}
            onClick={() => setActiveFloor(floor.id)}
            className={`flex-shrink-0 w-10 h-10 rounded-[12px] text-[13px] font-bold transition-all ${
              activeFloor === floor.id
                ? "bg-primary text-white shadow-sm"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {floor.label}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-3">
          {Object.entries(typeColors).filter(([k]) => k !== "common").map(([type, color]) => (
            <div key={type} className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: color }} />
              <span className="text-[10px] text-muted-foreground capitalize font-semibold">{type}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Map Canvas */}
      <div className="flex-1 mx-4 mb-2 bg-card border border-card-border rounded-[16px] overflow-hidden relative min-h-0">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M 5 0 L 0 0 0 5" fill="none" stroke="hsl(220 15% 91%)" strokeWidth="0.2" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />

          {mapRooms.map((room) => (
            <g
              key={room.id}
              onClick={() => handleRoomClick(room.label)}
              style={{ cursor: room.type !== "common" ? "pointer" : "default" }}
            >
              <rect
                x={room.x}
                y={room.y}
                width={room.w}
                height={room.h}
                rx="1.5"
                fill={typeColors[room.type] || "#E8ECF0"}
                stroke={selectedStore?.name === room.label || selectedStore?.name.startsWith(room.label) ? "#102035" : "white"}
                strokeWidth={selectedStore?.name === room.label || selectedStore?.name.startsWith(room.label) ? "1" : "0.5"}
                opacity={0.85}
              />
              <text
                x={room.x + room.w / 2}
                y={room.y + room.h / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="2.5"
                fill={room.type === "common" ? "#6B7280" : "#102035"}
                fontWeight="700"
              >
                {room.label}
              </text>
            </g>
          ))}

          {/* Current position — orange dot */}
          <circle cx="50" cy="48" r="2.5" fill="#F9903D" stroke="white" strokeWidth="1" />
          <circle cx="50" cy="48" r="4" fill="#F9903D" opacity="0.3">
            <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
          </circle>

          {/* Route line */}
          {showRoute && selectedStore && (
            <polyline
              points="50,48 35,42 20,38"
              fill="none"
              stroke="#3483E9"
              strokeWidth="1.2"
              strokeDasharray="2,1.5"
              opacity="0.9"
            />
          )}

          {/* Destination pin */}
          {selectedStore && (
            <circle cx="20" cy="38" r="2.5" fill="#3483E9" stroke="white" strokeWidth="0.8" />
          )}
        </svg>

        {/* Legend */}
        <div className="absolute top-3 left-3 bg-card/90 backdrop-blur-sm rounded-[12px] p-2.5 border border-card-border">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2.5 h-2.5 bg-[#F9903D] rounded-full" />
            <span className="text-[11px] text-foreground font-semibold">You are here</span>
          </div>
          {selectedStore && (
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-primary rounded-full" />
              <span className="text-[11px] text-foreground">{selectedStore.name}</span>
            </div>
          )}
        </div>

        {/* Active navigation banner overlay */}
        {showRoute && selectedStore && (
          <div className="absolute bottom-3 left-3 right-3 bg-card/95 backdrop-blur-sm rounded-[16px] p-3 border border-card-border shadow-md">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary/10 rounded-[10px] flex items-center justify-center">
                <Navigation className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-bold">Navigating to {selectedStore.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[11px] text-muted-foreground">~3 min walk · {selectedStore.floor}</span>
                </div>
              </div>
              <button onClick={() => { setShowRoute(false); setSelectedStore(null); }}>
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Search Results */}
      {searchQuery && !selectedStore && (
        <div className="mx-4 mb-2 bg-card rounded-[16px] border border-card-border max-h-44 overflow-y-auto mobile-scroll shadow-sm">
          {filteredStores.length === 0 ? (
            <p className="text-muted-foreground text-[13px] text-center py-4">No stores found</p>
          ) : (
            filteredStores.map((store) => (
              <button
                key={store.id}
                data-testid={`result-store-${store.id}`}
                onClick={() => handleNavigate(store)}
                className="w-full flex items-center gap-3 px-4 py-3 border-b border-card-border last:border-0 text-left hover-elevate"
              >
                <div className="w-10 h-10 rounded-[10px] overflow-hidden flex-shrink-0">
                  <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-[13px]">{store.name}</p>
                  <p className="text-[12px] text-muted-foreground">{store.floor} · {store.category}</p>
                </div>
                <div className="w-8 h-8 bg-[#F9903D]/10 rounded-[10px] flex items-center justify-center">
                  <Navigation className="w-4 h-4 text-[#F9903D]" />
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {/* Store Detail Bottom Sheet */}
      {selectedStore && !showRoute && (
        <div
          data-testid={`sheet-store-${selectedStore.id}`}
          className="mx-4 mb-2 bg-card rounded-[20px] border border-card-border shadow-lg overflow-hidden"
        >
          {/* Store Header */}
          <div className="flex items-center gap-3 p-4 border-b border-card-border">
            <div className="w-14 h-14 rounded-[14px] overflow-hidden flex-shrink-0">
              <img src={selectedStore.image} alt={selectedStore.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-[15px] text-foreground">{selectedStore.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <span className="text-[12px] text-muted-foreground">{selectedStore.floor} · {selectedStore.unit}</span>
              </div>
              <div className="flex items-center gap-3 mt-1.5">
                {/* Open/closed badge */}
                <span className={`flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${isOpenNow(selectedStore.openingHours) ? "bg-[#388872]/10 text-[#388872]" : "bg-[#E84040]/10 text-[#E84040]"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${isOpenNow(selectedStore.openingHours) ? "bg-[#388872]" : "bg-[#E84040]"}`} />
                  {isOpenNow(selectedStore.openingHours) ? "Open" : "Closed"}
                </span>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[12px] text-muted-foreground">{selectedStore.openingHours}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  <Star className="w-3 h-3 text-[#FFC533] fill-[#FFC533]" />
                  <span className="text-[12px] font-bold">{selectedStore.rating}</span>
                </div>
              </div>
            </div>
            <button
              data-testid="button-close-sheet"
              onClick={() => setSelectedStore(null)}
              className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Menu / Products */}
          {menu.length > 0 && (
            <div className="px-4 pt-3 pb-2">
              <p className="text-[12px] font-bold text-muted-foreground uppercase tracking-wide mb-2">
                {selectedStore.category === "F&B" ? "Popular Menu" : "Featured Items"}
              </p>
              <div className="flex gap-2 overflow-x-auto mobile-scroll pb-1">
                {menu.map((item, i) => (
                  <div
                    key={i}
                    data-testid={`menu-item-${i}`}
                    className="flex-shrink-0 w-24 bg-muted rounded-[14px] p-2.5 text-center"
                  >
                    <div className="text-[22px] mb-1">{item.emoji}</div>
                    <p className="text-[11px] font-bold text-foreground leading-tight line-clamp-2">{item.name}</p>
                    <p className="text-[10px] text-primary font-semibold mt-1">{item.price}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Promotions row */}
          {storePromos.length > 0 && (
            <div className="px-4 pt-1 pb-2">
              <div className="flex items-center gap-2 bg-primary/5 border border-primary/15 rounded-[12px] px-3 py-2">
                <Tag className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <p className="text-[12px] text-foreground flex-1">
                  <span className="font-bold text-primary">{storePromos.length} active promo{storePromos.length > 1 ? "s" : ""}</span>
                  {" — "}{storePromos[0].discount} off
                </p>
                <Link href="/promotions">
                  <span data-testid="link-store-promotions" className="text-[12px] text-primary font-bold flex items-center gap-0.5">
                    View <ChevronRight className="w-3 h-3" />
                  </span>
                </Link>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 px-4 pb-4 pt-1">
            <button
              data-testid="button-navigate-store"
              onClick={() => setShowRoute(true)}
              className="flex-1 flex items-center justify-center gap-1.5 bg-[#F9903D] text-white rounded-[14px] py-3 text-[13px] font-bold shadow-sm"
            >
              <Navigation className="w-4 h-4" />
              Navigate
            </button>
            <Link href={`/store/${selectedStore.id}`} className="flex-1">
              <button
                data-testid="button-store-detail"
                className="w-full flex items-center justify-center gap-1.5 bg-muted text-foreground rounded-[14px] py-3 text-[13px] font-bold"
              >
                <ChevronRight className="w-4 h-4" />
                Full Details
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

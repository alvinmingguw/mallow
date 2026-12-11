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
  // Ground Floor
  { id: "gf1", x: 5, y: 5, w: 27, h: 20, label: "Starbucks Reserve", type: "fnb", floor: "GF" },
  { id: "gf2", x: 37, y: 5, w: 26, h: 20, label: "Atrium", type: "common", floor: "GF" },
  { id: "gf3", x: 68, y: 5, w: 27, h: 20, label: "J.CO Donuts", type: "fnb", floor: "GF" },
  { id: "gf4", x: 5, y: 33, w: 22, h: 24, label: "Fore Coffee", type: "fnb", floor: "GF" },
  { id: "gf5", x: 32, y: 33, w: 36, h: 24, label: "Main Corridor", type: "common", floor: "GF" },
  { id: "gf6", x: 73, y: 33, w: 22, h: 24, label: "Indomaret", type: "lifestyle", floor: "GF" },
  { id: "gf7", x: 5, y: 63, w: 27, h: 22, label: "Food Court", type: "fnb", floor: "GF" },
  { id: "gf8", x: 37, y: 63, w: 26, h: 22, label: "Information", type: "common", floor: "GF" },
  { id: "gf9", x: 68, y: 63, w: 27, h: 22, label: "Kopi Kenangan", type: "fnb", floor: "GF" },

  // Floor 1
  { id: "l1-1", x: 5, y: 5, w: 27, h: 22, label: "Sephora", type: "beauty", floor: "L1" },
  { id: "l1-2", x: 37, y: 5, w: 26, h: 22, label: "Lobby L1", type: "common", floor: "L1" },
  { id: "l1-3", x: 68, y: 5, w: 27, h: 22, label: "Charles & Keith", type: "fashion", floor: "L1" },
  { id: "l1-4", x: 5, y: 33, w: 22, h: 24, label: "Wardah Beauty", type: "beauty", floor: "L1" },
  { id: "l1-5", x: 32, y: 33, w: 36, h: 24, label: "L1 Corridor", type: "common", floor: "L1" },
  { id: "l1-6", x: 73, y: 33, w: 22, h: 24, label: "Zara", type: "fashion", floor: "L1" },
  { id: "l1-7", x: 5, y: 63, w: 27, h: 22, label: "Erigo", type: "fashion", floor: "L1" },
  { id: "l1-8", x: 37, y: 63, w: 26, h: 22, label: "Café Area", type: "fnb", floor: "L1" },
  { id: "l1-9", x: 68, y: 63, w: 27, h: 22, label: "Cotton On", type: "fashion", floor: "L1" },

  // Floor 2
  { id: "l2-1", x: 5, y: 5, w: 27, h: 22, label: "H&M", type: "fashion", floor: "L2" },
  { id: "l2-2", x: 37, y: 5, w: 26, h: 22, label: "L2 Atrium", type: "common", floor: "L2" },
  { id: "l2-3", x: 68, y: 5, w: 27, h: 22, label: "Pull & Bear", type: "fashion", floor: "L2" },
  { id: "l2-4", x: 5, y: 33, w: 22, h: 24, label: "Sociolla", type: "beauty", floor: "L2" },
  { id: "l2-5", x: 32, y: 33, w: 36, h: 24, label: "L2 Corridor", type: "common", floor: "L2" },
  { id: "l2-6", x: 73, y: 33, w: 22, h: 24, label: "Kiehl's", type: "beauty", floor: "L2" },
  { id: "l2-7", x: 5, y: 63, w: 27, h: 22, label: "The Body Shop", type: "beauty", floor: "L2" },
  { id: "l2-8", x: 37, y: 63, w: 26, h: 22, label: "Uniqlo", type: "fashion", floor: "L2" },
  { id: "l2-9", x: 68, y: 63, w: 27, h: 22, label: "Starbucks L2", type: "fnb", floor: "L2" },

  // Floor 3
  { id: "l3-1", x: 5, y: 5, w: 27, h: 21, label: "Apple Store", type: "tech", floor: "L3" },
  { id: "l3-2", x: 37, y: 5, w: 26, h: 21, label: "L3 Atrium", type: "common", floor: "L3" },
  { id: "l3-3", x: 68, y: 5, w: 27, h: 21, label: "Miniso", type: "lifestyle", floor: "L3" },
  { id: "l3-4", x: 5, y: 31, w: 22, h: 23, label: "Samsung", type: "tech", floor: "L3" },
  { id: "l3-5", x: 32, y: 31, w: 36, h: 23, label: "L3 Corridor", type: "common", floor: "L3" },
  { id: "l3-6", x: 73, y: 31, w: 22, h: 23, label: "JD Sports", type: "sports", floor: "L3" },
  { id: "l3-7", x: 5, y: 59, w: 27, h: 21, label: "Gramedia", type: "lifestyle", floor: "L3" },
  { id: "l3-8", x: 37, y: 59, w: 26, h: 21, label: "Food Area L3", type: "fnb", floor: "L3" },
  { id: "l3-9", x: 68, y: 59, w: 27, h: 21, label: "XXI Cinema", type: "lifestyle", floor: "L3" },
  { id: "l3-a", x: 5,  y: 83, w: 27, h: 13, label: "Restrooms", type: "amenity", floor: "L3" },
  { id: "l3-b", x: 37, y: 83, w: 26, h: 13, label: "Prayer Room", type: "amenity", floor: "L3" },
  { id: "l3-c", x: 68, y: 83, w: 27, h: 13, label: "Nursing Room", type: "amenity", floor: "L3" },

  // Amenities — Ground Floor
  { id: "gf-a", x: 5,  y: 87, w: 27, h: 10, label: "Restrooms", type: "amenity", floor: "GF" },
  { id: "gf-b", x: 37, y: 87, w: 26, h: 10, label: "Prayer Room", type: "amenity", floor: "GF" },
  { id: "gf-c", x: 68, y: 87, w: 27, h: 10, label: "Nursing Room", type: "amenity", floor: "GF" },

  // Amenities — Floor 1
  { id: "l1-a", x: 5,  y: 87, w: 27, h: 10, label: "Restrooms", type: "amenity", floor: "L1" },
  { id: "l1-b", x: 37, y: 87, w: 26, h: 10, label: "Prayer Room", type: "amenity", floor: "L1" },
  { id: "l1-c", x: 68, y: 87, w: 27, h: 10, label: "Nursing Room", type: "amenity", floor: "L1" },

  // Amenities — Floor 2
  { id: "l2-a", x: 5,  y: 87, w: 27, h: 10, label: "Restrooms", type: "amenity", floor: "L2" },
  { id: "l2-b", x: 37, y: 87, w: 26, h: 10, label: "Prayer Room", type: "amenity", floor: "L2" },
  { id: "l2-c", x: 68, y: 87, w: 27, h: 10, label: "Nursing Room", type: "amenity", floor: "L2" },
];

const typeColors: Record<string, string> = {
  fnb: "#FFC533",
  fashion: "#3483E9",
  tech: "#9B59B6",
  beauty: "#EC4899",
  lifestyle: "#8B5CF6",
  sports: "#059669",
  amenity: "#14B8A6",
  common: "#E8ECF0",
};

const mockMenus: Record<string, { name: string; price: string; emoji: string }[]> = {
  "Starbucks Reserve": [
    { name: "Caramel Macchiato", price: "Rp 68.000", emoji: "☕" },
    { name: "Matcha Latte", price: "Rp 62.000", emoji: "🍵" },
    { name: "Cold Brew", price: "Rp 72.000", emoji: "🧊" },
    { name: "Butter Croissant", price: "Rp 38.000", emoji: "🥐" },
  ],
  "Starbucks": [
    { name: "Caramel Macchiato", price: "Rp 68.000", emoji: "☕" },
    { name: "Matcha Latte", price: "Rp 62.000", emoji: "🍵" },
    { name: "Cold Brew", price: "Rp 72.000", emoji: "🧊" },
    { name: "Croissant", price: "Rp 38.000", emoji: "🥐" },
  ],
  "Starbucks L2": [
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
  "J.CO Donuts": [
    { name: "Glazed Donut", price: "Rp 18.000", emoji: "🍩" },
    { name: "Alcapone", price: "Rp 22.000", emoji: "🍩" },
    { name: "J.Cool Yoghurt", price: "Rp 35.000", emoji: "🍦" },
    { name: "O'Mato Coffee", price: "Rp 45.000", emoji: "☕" },
  ],
  "Fore Coffee": [
    { name: "Fore Latte", price: "Rp 38.000", emoji: "☕" },
    { name: "Matcha Latte", price: "Rp 40.000", emoji: "🍵" },
    { name: "Sparkling Americano", price: "Rp 42.000", emoji: "🧊" },
    { name: "Croissant", price: "Rp 32.000", emoji: "🥐" },
  ],
  "Food Court": [
    { name: "Nasi Goreng", price: "Rp 35.000", emoji: "🍛" },
    { name: "Mie Ayam", price: "Rp 28.000", emoji: "🍜" },
    { name: "Gado-gado", price: "Rp 25.000", emoji: "🥗" },
    { name: "Es Teh Manis", price: "Rp 10.000", emoji: "🧃" },
  ],
  "H&M": [
    { name: "Basic T-Shirt", price: "Rp 149.000", emoji: "👕" },
    { name: "Slim Jeans", price: "Rp 399.000", emoji: "👖" },
    { name: "Hoodie", price: "Rp 299.000", emoji: "🧥" },
    { name: "Sneakers", price: "Rp 449.000", emoji: "👟" },
  ],
  "Zara": [
    { name: "Floral Dress", price: "Rp 599.000", emoji: "👗" },
    { name: "Blazer", price: "Rp 799.000", emoji: "🧥" },
    { name: "Ankle Boots", price: "Rp 899.000", emoji: "👢" },
    { name: "Leather Bag", price: "Rp 1.299.000", emoji: "👜" },
  ],
  "Pull & Bear": [
    { name: "Cargo Pants", price: "Rp 499.000", emoji: "👖" },
    { name: "Oversized Tee", price: "Rp 199.000", emoji: "👕" },
    { name: "Bucket Hat", price: "Rp 149.000", emoji: "🧢" },
    { name: "Canvas Sneakers", price: "Rp 399.000", emoji: "👟" },
  ],
  "Erigo": [
    { name: "Batik Modern Shirt", price: "Rp 279.000", emoji: "👘" },
    { name: "Graphic Tee", price: "Rp 199.000", emoji: "👕" },
    { name: "Cargo Shorts", price: "Rp 249.000", emoji: "🩳" },
    { name: "Cap", price: "Rp 129.000", emoji: "🧢" },
  ],
  "Cotton On": [
    { name: "Body Tee", price: "Rp 179.000", emoji: "👕" },
    { name: "Midi Skirt", price: "Rp 329.000", emoji: "👗" },
    { name: "Zip Hoodie", price: "Rp 359.000", emoji: "🧥" },
    { name: "Tote Bag", price: "Rp 149.000", emoji: "👜" },
  ],
  "Uniqlo": [
    { name: "HEATTECH Inner", price: "Rp 199.000", emoji: "🧥" },
    { name: "AIRism T-Shirt", price: "Rp 149.000", emoji: "👕" },
    { name: "Wide Pants", price: "Rp 399.000", emoji: "👖" },
    { name: "UV Protection Parka", price: "Rp 499.000", emoji: "🧥" },
  ],
  "Sephora": [
    { name: "Charlotte Tilbury Blush", price: "Rp 520.000", emoji: "💄" },
    { name: "Rare Beauty Tint", price: "Rp 410.000", emoji: "💋" },
    { name: "Laneige Lip Mask", price: "Rp 230.000", emoji: "💆" },
    { name: "Fenty Beauty Foundation", price: "Rp 650.000", emoji: "✨" },
  ],
  "Wardah Beauty": [
    { name: "Exclusive Matte Lip", price: "Rp 65.000", emoji: "💄" },
    { name: "White Secret Serum", price: "Rp 89.000", emoji: "💧" },
    { name: "UV Shield SPF50", price: "Rp 75.000", emoji: "🌞" },
    { name: "Hydrating Toner", price: "Rp 55.000", emoji: "✨" },
  ],
  "Sociolla": [
    { name: "Somethinc Niacinamide", price: "Rp 99.000", emoji: "💧" },
    { name: "Dear Me Lip Butter", price: "Rp 85.000", emoji: "💄" },
    { name: "Skintific Barrier Cream", price: "Rp 129.000", emoji: "🌿" },
    { name: "Rollover Reaction Blush", price: "Rp 145.000", emoji: "✨" },
  ],
  "The Body Shop": [
    { name: "Shea Body Butter", price: "Rp 289.000", emoji: "🌿" },
    { name: "Vitamin C Serum", price: "Rp 379.000", emoji: "🍋" },
    { name: "Mango Body Scrub", price: "Rp 219.000", emoji: "🥭" },
    { name: "Tea Tree Cleanser", price: "Rp 199.000", emoji: "💧" },
  ],
  "Kiehl's": [
    { name: "Ultra Facial Cream", price: "Rp 650.000", emoji: "🌸" },
    { name: "Midnight Recovery Oil", price: "Rp 890.000", emoji: "🌙" },
    { name: "Rare Earth Mask", price: "Rp 490.000", emoji: "🌿" },
    { name: "Calendula Toner", price: "Rp 520.000", emoji: "💧" },
  ],
  "Charles & Keith": [
    { name: "Structured Tote", price: "Rp 899.000", emoji: "👜" },
    { name: "Heeled Mules", price: "Rp 699.000", emoji: "👠" },
    { name: "Mini Crossbody", price: "Rp 599.000", emoji: "👛" },
    { name: "Pointed Flats", price: "Rp 549.000", emoji: "👟" },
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
  "Gramedia": [
    { name: "Best Seller Novel", price: "Rp 89.000", emoji: "📚" },
    { name: "Leuchtturm Notebook", price: "Rp 249.000", emoji: "📓" },
    { name: "Watercolour Set", price: "Rp 185.000", emoji: "🎨" },
    { name: "Puzzle 1000pc", price: "Rp 145.000", emoji: "🧩" },
  ],
  "JD Sports": [
    { name: "Nike Air Max 97", price: "Rp 2.199.000", emoji: "👟" },
    { name: "Adidas Samba OG", price: "Rp 1.899.000", emoji: "👟" },
    { name: "New Balance 550", price: "Rp 1.799.000", emoji: "👟" },
    { name: "Nike Tech Fleece", price: "Rp 1.299.000", emoji: "🧥" },
  ],
  "Miniso": [
    { name: "Sanrio Blind Box", price: "Rp 89.000", emoji: "🎁" },
    { name: "Plushie Keychain", price: "Rp 49.000", emoji: "🧸" },
    { name: "Skincare Tool Set", price: "Rp 125.000", emoji: "✨" },
    { name: "Aesthetic Stationery", price: "Rp 35.000", emoji: "📝" },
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
      <div className="bg-card border-b border-card-border px-4 pt-10 pb-5 z-40">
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
        <div className="ml-auto flex items-center gap-2 flex-wrap justify-end">
          {Array.from(new Set(mapRooms.filter(r => r.floor === activeFloor && r.type !== "common").map(r => r.type))).map((type) => (
            <div key={type} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-sm flex-shrink-0" style={{ backgroundColor: typeColors[type] }} />
              <span className="text-[9px] text-muted-foreground capitalize font-semibold">{type === "fnb" ? "F&B" : type}</span>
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

          {mapRooms.filter((r) => r.floor === activeFloor).map((room) => {
            const isAmenity = room.type === "amenity";
            const isCommon = room.type === "common";
            const isClickable = !isCommon && !isAmenity;
            return (
              <g
                key={room.id}
                onClick={() => isClickable && handleRoomClick(room.label)}
                style={{ cursor: isClickable ? "pointer" : "default" }}
              >
                <rect
                  x={room.x}
                  y={room.y}
                  width={room.w}
                  height={room.h}
                  rx="1.5"
                  fill={typeColors[room.type] || "#E8ECF0"}
                  stroke={selectedStore?.name === room.label ? "#102035" : "white"}
                  strokeWidth={selectedStore?.name === room.label ? "1" : "0.5"}
                  opacity={isAmenity ? 0.7 : 0.85}
                />
                {isAmenity && (
                  <text
                    x={room.x + room.w / 2}
                    y={room.y + room.h / 2 - 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="2.8"
                    fill="white"
                    fontWeight="700"
                  >
                    {room.label === "Restrooms" ? "🚾" : room.label === "Prayer Room" ? "🕌" : "🤱"}
                  </text>
                )}
                <text
                  x={room.x + room.w / 2}
                  y={isAmenity ? room.y + room.h / 2 + 2.5 : room.y + room.h / 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={isAmenity ? "2" : "2.5"}
                  fill={isCommon ? "#6B7280" : isAmenity ? "white" : "#102035"}
                  fontWeight="700"
                >
                  {room.label}
                </text>
              </g>
            );
          })}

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

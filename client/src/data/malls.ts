export interface Mall {
  id: string;
  name: string;
  location: string;
  distance: string;
  distanceKm: number;
  rating: number;
  totalStores: number;
  openingHours: string;
  image: string;
  parkingAvailable: boolean;
  parkingSlots: number;
  totalParkingSlots: number;
  promotionsCount: number;
  floors: number;
  tags: string[];
  description: string;
  address: string;
  peakHours: string;
}

export const malls: Mall[] = [
  {
    id: "m1",
    name: "Grand Indonesia",
    location: "Central Jakarta",
    distance: "0.5 km",
    distanceKm: 0.5,
    rating: 4.8,
    totalStores: 300,
    openingHours: "10:00 - 22:00",
    image: "/images/mall-grand.png",
    parkingAvailable: true,
    parkingSlots: 42,
    totalParkingSlots: 200,
    promotionsCount: 15,
    floors: 8,
    tags: ["Luxury", "Fashion", "F&B", "Entertainment"],
    description: "The premier luxury shopping destination in the heart of Jakarta, featuring world-class brands and dining experiences.",
    address: "Jl. M.H. Thamrin No.1, Central Jakarta",
    peakHours: "15:00 - 20:00",
  },
  {
    id: "m2",
    name: "Plaza Senayan",
    location: "South Jakarta",
    distance: "2.1 km",
    distanceKm: 2.1,
    rating: 4.6,
    totalStores: 180,
    openingHours: "10:00 - 22:00",
    image: "/images/mall-plaza.png",
    parkingAvailable: true,
    parkingSlots: 18,
    totalParkingSlots: 150,
    promotionsCount: 10,
    floors: 6,
    tags: ["Fashion", "Lifestyle", "F&B"],
    description: "An iconic upscale shopping mall with a curated selection of premium international brands and Indonesian designers.",
    address: "Jl. Asia Afrika No.8, South Jakarta",
    peakHours: "14:00 - 19:00",
  },
  {
    id: "m3",
    name: "Central Park Mall",
    location: "West Jakarta",
    distance: "3.8 km",
    distanceKm: 3.8,
    rating: 4.5,
    totalStores: 250,
    openingHours: "10:00 - 22:00",
    image: "/images/mall-central.png",
    parkingAvailable: true,
    parkingSlots: 65,
    totalParkingSlots: 300,
    promotionsCount: 22,
    floors: 7,
    tags: ["Family", "Entertainment", "F&B", "Fashion"],
    description: "A family-friendly mega mall integrated with a hotel and lush garden park, offering diverse shopping and entertainment.",
    address: "Jl. Letjen S. Parman No.28, West Jakarta",
    peakHours: "12:00 - 20:00",
  },
  {
    id: "m4",
    name: "Pondok Indah Mall",
    location: "South Jakarta",
    distance: "5.2 km",
    distanceKm: 5.2,
    rating: 4.7,
    totalStores: 220,
    openingHours: "10:00 - 22:00",
    image: "/images/mall-pondok.png",
    parkingAvailable: false,
    parkingSlots: 0,
    totalParkingSlots: 180,
    promotionsCount: 8,
    floors: 5,
    tags: ["Luxury", "Lifestyle", "Wellness"],
    description: "A sophisticated lifestyle mall serving the upscale Pondok Indah neighborhood with premium curated experiences.",
    address: "Jl. Metro Pondok Indah, South Jakarta",
    peakHours: "16:00 - 21:00",
  },
];

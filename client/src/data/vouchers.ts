export interface Voucher {
  id: string;
  value: number;
  title: string;
  description: string;
  mall: string;
  mallId: string | null;
  price: number;
  validityDays: number;
  categories: string[];
  popular: boolean;
  color: string;
}

export interface OwnedVoucher {
  id: string;
  voucherId: string;
  code: string;
  value: number;
  title: string;
  mall: string;
  purchaseDate: string;
  expiryDate: string;
  used: boolean;
  color: string;
}

export const vouchers: Voucher[] = [
  {
    id: "v1",
    value: 100000,
    title: "Shopping Starter",
    description: "Perfect for everyday shopping. Valid at all partner malls.",
    mall: "All Partner Malls",
    mallId: null,
    price: 95000,
    validityDays: 90,
    categories: ["Fashion", "F&B", "Electronics"],
    popular: false,
    color: "blue",
  },
  {
    id: "v2",
    value: 250000,
    title: "Weekend Shopper",
    description: "Get more value with a Rp 250K voucher. Great for bigger purchases.",
    mall: "All Partner Malls",
    mallId: null,
    price: 230000,
    validityDays: 90,
    categories: ["Fashion", "F&B", "Electronics", "Entertainment"],
    popular: true,
    color: "orange",
  },
  {
    id: "v3",
    value: 500000,
    title: "Mega Shopper",
    description: "Maximum value for serious shoppers. Valid everywhere.",
    mall: "All Partner Malls",
    mallId: null,
    price: 450000,
    validityDays: 120,
    categories: ["All Categories"],
    popular: false,
    color: "yellow",
  },
  {
    id: "v4",
    value: 150000,
    title: "Grand Indonesia Special",
    description: "Exclusive voucher for Grand Indonesia with extra savings.",
    mall: "Grand Indonesia",
    mallId: "m1",
    price: 130000,
    validityDays: 60,
    categories: ["Fashion", "F&B", "Luxury"],
    popular: false,
    color: "teal",
  },
];

export const myVouchers: OwnedVoucher[] = [
  {
    id: "ov1",
    voucherId: "v2",
    code: "MALL-X7K2-P9QR",
    value: 250000,
    title: "Weekend Shopper",
    mall: "All Partner Malls",
    purchaseDate: "2026-01-15",
    expiryDate: "2026-04-15",
    used: false,
    color: "orange",
  },
  {
    id: "ov2",
    voucherId: "v1",
    code: "MALL-A3N5-T8WE",
    value: 100000,
    title: "Shopping Starter",
    mall: "All Partner Malls",
    purchaseDate: "2026-01-20",
    expiryDate: "2026-04-20",
    used: false,
    color: "blue",
  },
  {
    id: "ov3",
    voucherId: "v3",
    code: "MALL-C9M1-Y4DK",
    value: 500000,
    title: "Mega Shopper",
    mall: "All Partner Malls",
    purchaseDate: "2025-12-01",
    expiryDate: "2026-03-31",
    used: true,
    color: "yellow",
  },
];

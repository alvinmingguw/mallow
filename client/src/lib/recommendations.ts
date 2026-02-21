import { Promotion } from "@/data/promotions";
import { Store } from "@/data/stores";

export type UserPreferences = {
  categories: string[];
  favoriteStores: string[];
  recentMalls: string[];
};

export const defaultPreferences: UserPreferences = {
  categories: ["Fashion", "F&B"],
  favoriteStores: ["s1", "s2"],
  recentMalls: ["m1", "m3"],
};

export function getRecommendedPromotions(
  userPreferences: UserPreferences,
  promotions: Promotion[]
): Promotion[] {
  const scored = promotions.map((promo) => {
    let score = 0;
    if (userPreferences.categories.includes(promo.category)) score += 3;
    if (userPreferences.recentMalls.includes(promo.mallId)) score += 2;
    if (promo.badge === "hot") score += 2;
    if (promo.badge === "exclusive") score += 1;
    if (promo.badge === "limited") score += 1;
    return { promo, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .map((item) => item.promo);
}

export function getNearbyPromotions(
  mallId: string,
  promotions: Promotion[]
): Promotion[] {
  return promotions.filter((p) => p.mallId === mallId);
}

export function getTrendingPromotions(promotions: Promotion[]): Promotion[] {
  const order = ["hot", "limited", "exclusive", "new", null];
  return [...promotions].sort(
    (a, b) => order.indexOf(a.badge) - order.indexOf(b.badge)
  );
}

export function getRecommendedStores(
  userPreferences: UserPreferences,
  stores: Store[]
): Store[] {
  return stores.filter((store) =>
    userPreferences.categories.includes(store.category)
  );
}

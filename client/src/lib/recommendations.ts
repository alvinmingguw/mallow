import { Promotion } from "@/data/promotions";
import { Store } from "@/data/stores";

export type UserPreferences = {
  categories: string[];
  favoriteStores: string[];
  recentMalls: string[];
};

// Persona: 28-year-old upper-middle-class Indonesian woman
// Interests: beauty, skincare, fashion, specialty coffee, lifestyle
export const defaultPreferences: UserPreferences = {
  categories: ["Beauty", "Fashion", "F&B", "Lifestyle"],
  favoriteStores: ["s9", "s10", "s4", "s12", "s2"],
  recentMalls: ["m1", "m2"],
};

export function getRecommendedPromotions(
  userPreferences: UserPreferences,
  promotions: Promotion[]
): Promotion[] {
  const scored = promotions.map((promo) => {
    let score = 0;
    if (userPreferences.categories.includes(promo.category)) score += 4;
    if (userPreferences.recentMalls.includes(promo.mallId)) score += 2;
    if (promo.badge === "hot") score += 2;
    if (promo.badge === "exclusive") score += 2;
    if (promo.badge === "limited") score += 1;
    if (promo.badge === "new") score += 1;
    // Boost beauty category for this persona
    if (promo.category === "Beauty") score += 3;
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

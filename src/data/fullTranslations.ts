import type { Language } from '../types';

// TÜM ürünlerin tam çevirileri
export const fullTranslations: Record<string, Record<Language, { name: string; description: string; detailedDescription: string }>> = {
  "Tatlı Alana Kahve Bedava": {
    tr: { name: "Tatlı Alana Kahve Bedava", description: "", detailedDescription: "Herhangi bir tatlı siparişinizle kahveniz bizden!" },
    en: { name: "Free Coffee with Dessert", description: "", detailedDescription: "Your coffee is on us with any dessert order!" },
    ru: { name: "Free Coffee with Dessert", description: "", detailedDescription: "Your coffee is on us with any dessert order!" }
  }
};

export const categoryTranslations: Record<string, Record<Language, string>> = {
  "Kampanya": { tr: "Kampanya", en: "Campaign", ru: "Campaign" },
  "Frozen": { tr: "Frozen", en: "Frozen", ru: "Frozen" },
  "Soğuk İçecekler": { tr: "Soğuk İçecekler", en: "Cold Drinks", ru: "Cold Drinks" },
  "Lumi Özel": { tr: "Lumi Özel", en: "Lumi Special", ru: "Lumi Special" },
  "Kokteyller": { tr: "Kokteyller", en: "Cocktails", ru: "Cocktails" },
  "Atıştırmalıklar": { tr: "Atıştırmalıklar", en: "Snacks", ru: "Snacks" },
  "Tatlılar": { tr: "Tatlılar", en: "Desserts", ru: "Desserts" },
  "Sıcak Kahveler": { tr: "Sıcak Kahveler", en: "Hot Coffees", ru: "Hot Coffees" },
  "Soğuk Kahveler": { tr: "Soğuk Kahveler", en: "Cold Coffees", ru: "Cold Coffees" },
  "Geleneksel Kahveler": { tr: "Geleneksel Kahveler", en: "Traditional Coffees", ru: "Traditional Coffees" },
  "Sıcak İçecekler": { tr: "Sıcak İçecekler", en: "Hot Drinks", ru: "Hot Drinks" },
  "Bitki Çayları": { tr: "Bitki Çayları", en: "Herbal Teas", ru: "Herbal Teas" },
  "Milkshake": { tr: "Milkshake", en: "Milkshake", ru: "Milkshake" }
};

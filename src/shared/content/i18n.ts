import { categories, menuItems } from "@/shared/content/data";
import type { Locale, TranslatedText } from "@/shared/types";

export { categories, menuItems };

export function t(text: TranslatedText, locale: Locale) {
  return text[locale];
}

export function formatPrice(price: number, locale: Locale) {
  return locale === "zh" ? `¥${price}` : `RMB ${price}`;
}

export function getMenuById(id: string) {
  return menuItems.find((item) => item.id === id);
}

export function getCategoryById(id: string) {
  return categories.find((item) => item.id === id);
}

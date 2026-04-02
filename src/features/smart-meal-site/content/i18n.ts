import type { Locale, TranslatedText } from "../types";
import { categories, menuItems } from "./data";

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

export const navigation = [
  { href: "/", label: { zh: "首页", en: "Home" } },
  { href: "/menu", label: { zh: "餐品预览", en: "Menu" } },
  { href: "/story", label: { zh: "智能原理", en: "How it Works" } },
  { href: "/faq", label: { zh: "常见问题", en: "FAQ" } },
  { href: "/admin", label: { zh: "终端管理台", en: "Machine Admin" } },
] as const;

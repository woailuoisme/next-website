export type Locale = "zh" | "en";
export type ThemeMode = "light" | "dark";

export type TranslatedText = {
  zh: string;
  en: string;
};

export type MenuCategory = {
  id: string;
  label: TranslatedText;
  order: number;
  highlighted?: boolean;
};

export type MenuItem = {
  id: string;
  slug: string;
  name: TranslatedText;
  description: TranslatedText;
  categoryId: string;
  price: number;
  available: boolean;
  stock: number;
  featured?: boolean;
  ingredients: TranslatedText[];
  tags: string[];
  customizationOptions: TranslatedText[];
  servingNotes: TranslatedText;
};

export type Recommendation = {
  id: string;
  title: TranslatedText;
  reason: TranslatedText;
  itemIds: string[];
  context: string;
};

export type FaqEntry = {
  id: string;
  question: TranslatedText;
  answer: TranslatedText;
  order: number;
  topic: string;
};

export type BrandContent = {
  id: string;
  headline: TranslatedText;
  story: TranslatedText;
  highlights: TranslatedText[];
  hours: TranslatedText;
  location: TranslatedText;
  serviceStyle: TranslatedText;
  heroNote: TranslatedText;
};

export type MenuEditSnapshot = {
  menu: MenuItem[];
  recommendations: Recommendation[];
  brand: BrandContent;
  faq: FaqEntry[];
};

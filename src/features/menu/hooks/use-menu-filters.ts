import { useLocale } from "next-intl";
import { useMemo, useState } from "react";
import { useMealStore } from "@/shared/store/use-meal-store";
import type { MenuItem } from "@/shared/types";

export function useMenuFilters() {
  const locale = useLocale();
  const { contentOverrides } = useMealStore();
  const menu = contentOverrides?.menu || [];

  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return menu.filter((item: MenuItem) => {
      const matchesCategory =
        activeCategory === "all" ||
        (activeCategory === "featured" && item.featured) ||
        item.categoryId === activeCategory;

      const nameMatch = (item.name.zh + item.name.en)
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const descMatch = (item.description.zh + item.description.en)
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return matchesCategory && (nameMatch || descMatch);
    });
  }, [menu, activeCategory, searchQuery]);

  return {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    filteredItems,
    locale,
  };
}

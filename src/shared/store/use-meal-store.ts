import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITIAL_CONTENT } from "@/shared/content/data";
import type { MenuEditSnapshot, ThemeMode } from "@/shared/types";

interface MealSiteState {
  themeMode: ThemeMode;
  contentOverrides: MenuEditSnapshot;

  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  updateContent: (content: Partial<MenuEditSnapshot>) => void;
  resetContent: () => void;
}

export const useMealStore = create<MealSiteState>()(
  persist(
    (set) => ({
      themeMode: "light",
      contentOverrides: INITIAL_CONTENT,

      setThemeMode: (mode) => set({ themeMode: mode }),
      toggleTheme: () =>
        set((state) => ({
          themeMode: state.themeMode === "light" ? "dark" : "light",
        })),
      updateContent: (content) =>
        set((state) => ({
          contentOverrides: { ...state.contentOverrides, ...content },
        })),
      resetContent: () => set({ contentOverrides: INITIAL_CONTENT }),
    }),
    {
      name: "smart-meal-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

// Helper selectors
export const useThemeMode = () => useMealStore((state) => state.themeMode);
export const useContentOverrides = () =>
  useMealStore((state) => state.contentOverrides);
export const useMealSiteActions = () => {
  const { setThemeMode, toggleTheme, updateContent, resetContent } =
    useMealStore();
  return { setThemeMode, toggleTheme, updateContent, resetContent };
};

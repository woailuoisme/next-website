import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITIAL_CONTENT } from "../content/data";
import type { MenuEditSnapshot, ThemeMode } from "../types";

interface VendingState {
  themeMode: ThemeMode;
  contentOverrides: MenuEditSnapshot;

  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  updateContent: (content: Partial<MenuEditSnapshot>) => void;
  resetContent: () => void;
}

export const useVendingStore = create<VendingState>()(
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
      name: "vending-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

// Helper selectors
export const useThemeMode = () => useVendingStore((state) => state.themeMode);
export const useContentOverrides = () =>
  useVendingStore((state) => state.contentOverrides);
export const useVendingActions = () => {
  const { setThemeMode, toggleTheme, updateContent, resetContent } =
    useVendingStore();
  return { setThemeMode, toggleTheme, updateContent, resetContent };
};

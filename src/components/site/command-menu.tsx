"use client";

import {
  FileText,
  Home,
  Moon,
  Search,
  Settings,
  Sun,
  Utensils,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import * as React from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useRouter } from "@/i18n/routing";
import { useMealStore } from "@/shared/store/use-meal-store";

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const t = useTranslations("command");
  const router = useRouter();
  const locale = useLocale();
  const themeMode = useMealStore((state) => state.themeMode);
  const setThemeMode = useMealStore((state) => state.setThemeMode);
  const contentOverrides = useMealStore((state) => state.contentOverrides);
  const menu = contentOverrides?.menu || [];

  const [search, setSearch] = React.useState("");

  const filteredProducts = React.useMemo(() => {
    if (!search.trim()) return [];
    return menu
      .filter((item) => {
        const nameMatch = (item.name.zh + item.name.en)
          .toLowerCase()
          .includes(search.toLowerCase());
        const descMatch = (item.description.zh + item.description.en)
          .toLowerCase()
          .includes(search.toLowerCase());
        return nameMatch || descMatch;
      })
      .slice(0, 5);
  }, [menu, search]);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-full border border-border/40 bg-zinc-100/50 dark:bg-zinc-900/50 text-sm text-muted-foreground hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 transition-all group/cmd-btn"
      >
        <Search
          size={14}
          className="group-hover/cmd-btn:text-emerald-500 transition-colors"
        />
        <span className="hidden sm:inline-block w-24 text-left truncate">
          {t("search")}
        </span>
        <kbd className="inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-80 uppercase transition-opacity group-hover/cmd-btn:opacity-100">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder={t("placeholder")}
          value={search}
          onValueChange={setSearch}
        />
        <CommandList className="max-h-[350px] overflow-y-auto scrollbar-thin">
          <CommandEmpty>{t("empty")}</CommandEmpty>

          {filteredProducts.length > 0 && (
            <CommandGroup heading={t("products")}>
              {filteredProducts.map((item) => (
                <CommandItem
                  key={item.id}
                  onSelect={() =>
                    runCommand(() => router.push(`/menu?search=${item.id}`))
                  }
                  className="rounded-xl mx-2 cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center">
                    <Utensils className="mr-2 h-4 w-4 text-emerald-500" />
                    <span>{locale === "zh" ? item.name.zh : item.name.en}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ¥{item.price}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          <CommandGroup heading={t("pages")}>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/"))}
              className="rounded-xl mx-2 cursor-pointer"
            >
              <Home className="mr-2 h-4 w-4" />
              <span>{t("home")}</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/menu"))}
              className="rounded-xl mx-2 cursor-pointer"
            >
              <Utensils className="mr-2 h-4 w-4" />
              <span>{t("menu")}</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/story"))}
              className="rounded-xl mx-2 cursor-pointer"
            >
              <FileText className="mr-2 h-4 w-4" />
              <span>{t("story")}</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/faq"))}
              className="rounded-xl mx-2 cursor-pointer"
            >
              <Settings className="mr-2 h-4 w-4" />
              <span>{t("faq")}</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator className="my-2" />
          <CommandGroup heading={t("theme")}>
            <CommandItem
              onSelect={() => runCommand(() => setThemeMode("light"))}
              className="rounded-xl mx-2 cursor-pointer"
            >
              <Sun className="mr-2 h-4 w-4" />
              <span>{t("light")}</span>
              {themeMode === "light" && (
                <div className="ml-auto flex items-center gap-1.5 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/10 shadow-[0_0_8px_rgba(16,185,129,0.15)]">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  ACTIVE
                </div>
              )}
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => setThemeMode("dark"))}
              className="rounded-xl mx-2 cursor-pointer"
            >
              <Moon className="mr-2 h-4 w-4" />
              <span>{t("dark")}</span>
              {themeMode === "dark" && (
                <div className="ml-auto flex items-center gap-1.5 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/10 shadow-[0_0_8px_rgba(16,185,129,0.15)]">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  ACTIVE
                </div>
              )}
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

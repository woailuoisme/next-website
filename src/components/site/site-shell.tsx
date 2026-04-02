"use client";

import {
  ChevronRight,
  Languages,
  LayoutDashboard,
  LogIn,
  Menu,
  Moon,
  Sun,
  UserPlus,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AuthDialog } from "@/features/smart-meal-site/components/auth-dialogs";
import { useMealStore } from "@/features/smart-meal-site/store/use-meal-store";
import type { ThemeMode } from "@/features/smart-meal-site/types";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { cn } from "@/lib/utils";

function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations("nav");
  const locale = useLocale() as "zh" | "en";
  const pathname = usePathname();
  const router = useRouter();

  const theme = useMealStore((state) => state.themeMode);
  const toggleTheme = useMealStore((state) => state.toggleTheme);

  const [isScrolled, setIsScrolled] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");

  const openAuth = (mode: "signin" | "signup") => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/menu", label: t("menu") },
    { href: "/story", label: t("story") },
    { href: "/faq", label: t("faq") },
  ];

  const handleLocaleChange = (nextLocale: string) => {
    router.replace(pathname, { locale: nextLocale });
  };

  const authLabels = {
    signin: { zh: "登录", en: "Sign In" },
    signup: { zh: "注册", en: "Sign Up" },
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-background selection:bg-emerald-500/30">
      <AuthDialog
        open={authOpen}
        onOpenChange={setAuthOpen}
        defaultMode={authMode}
      />
      {/* Header with enhanced glassmorphism */}
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-500",
          isScrolled
            ? "bg-white/70 dark:bg-zinc-950/70 backdrop-blur-2xl border-b border-white/10 shadow-2xl py-3"
            : "bg-transparent border-transparent py-6",
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-3 text-2xl font-black tracking-tighter hover:opacity-90 transition-opacity"
          >
            <div className="h-10 w-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
              <LayoutDashboard size={22} />
            </div>
            <span className="hidden sm:inline-block bg-clip-text text-transparent bg-linear-to-r from-foreground to-foreground/50">
              SMART MEAL
            </span>
          </Link>

          {/* Desktop Nav with interactive underline */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-6 py-2.5 rounded-xl text-sm font-black transition-all relative group/nav",
                  pathname === link.href
                    ? "text-emerald-500"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5",
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-6 right-6 h-1 bg-emerald-500 rounded-full"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Languages size={18} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-40 rounded-2xl p-2 border-border/40 select-none"
              >
                <DropdownMenuItem
                  className={cn(
                    "rounded-xl px-3 py-2 cursor-pointer",
                    locale === "zh" &&
                      "bg-emerald-500/10 text-emerald-600 font-medium",
                  )}
                  onClick={() => handleLocaleChange("zh")}
                >
                  简体中文
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={cn(
                    "rounded-xl px-3 py-2 cursor-pointer",
                    locale === "en" &&
                      "bg-emerald-500/10 text-emerald-600 font-medium",
                  )}
                  onClick={() => handleLocaleChange("en")}
                >
                  English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={toggleTheme}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </Button>

            <div className="h-6 w-px bg-border/40 mx-1 hidden sm:block" />

            {/* Desktop Auth Buttons */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openAuth("signin")}
              className="hidden sm:flex rounded-full text-sm font-bold hover:bg-muted/60 transition-all"
            >
              <LogIn size={14} className="mr-1.5" />
              {authLabels.signin[locale]}
            </Button>
            <Button
              size="sm"
              onClick={() => openAuth("signup")}
              className="hidden sm:flex rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-lg shadow-emerald-500/20 transition-all"
            >
              <UserPlus size={14} className="mr-1.5" />
              {authLabels.signup[locale]}
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden rounded-full"
                >
                  <Menu size={20} />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] border-l border-border/40 p-0"
              >
                <div className="flex flex-col h-full bg-background">
                  <SheetHeader className="p-6 border-b border-border/40">
                    <SheetTitle className="text-left flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                        <LayoutDashboard size={18} />
                      </div>
                      SMART VENDING
                    </SheetTitle>
                  </SheetHeader>
                  <div className="relative flex-1 overflow-y-auto py-6 px-4">
                    <div className="flex flex-col gap-2">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className={cn(
                            "flex items-center justify-between p-4 rounded-2xl text-lg font-medium transition-all",
                            pathname === link.href
                              ? "bg-emerald-500/10 text-emerald-600"
                              : "text-muted-foreground hover:bg-muted/50",
                          )}
                        >
                          {link.label}
                          <ChevronRight size={18} className="opacity-40" />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 border-t border-border/40 bg-muted/20 flex flex-col gap-3">
                    <Button
                      variant="outline"
                      className="w-full rounded-2xl border-border/60 font-bold"
                      onClick={() => openAuth("signin")}
                    >
                      <LogIn size={16} className="mr-2" />
                      {authLabels.signin[locale]}
                    </Button>
                    <Button
                      className="w-full rounded-2xl bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-500/20 font-bold"
                      onClick={() => openAuth("signup")}
                    >
                      <UserPlus size={16} className="mr-2" />
                      {authLabels.signup[locale]}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative flex-1 pt-20">{children}</main>

      {/* Footer — hidden on /admin */}
      {pathname !== "/admin" && (
        <footer className="bg-muted/30 border-t border-border/40 py-12">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-2">
                <div className="flex items-center gap-2 text-xl font-bold mb-6">
                  <div className="h-8 w-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-lg">
                    <LayoutDashboard size={18} />
                  </div>
                  <span>SMART VENDING</span>
                </div>
                <p className="text-muted-foreground max-w-md leading-relaxed">
                  {locale === "zh"
                    ? "利用智能温控与自动化技术，为您提供全天候的高品质精致简餐。每一份餐点都经过精心研发，确保口感与营养的完美平衡。"
                    : "Experience premium dining with smart temperature control and automated technology. Available 24/7, crafted for taste and nutrition."}
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">
                  Quick Links
                </h4>
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-muted-foreground hover:text-emerald-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">
                  Follow Us
                </h4>
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-background border border-border/60 flex items-center justify-center hover:border-emerald-500 hover:text-emerald-500 cursor-pointer transition-all">
                    <X size={18} />
                  </div>
                  <div className="h-10 w-10 rounded-full bg-background border border-border/60 flex items-center justify-center hover:border-emerald-500 hover:text-emerald-500 cursor-pointer transition-all">
                    <ChevronRight size={18} className="-rotate-45" />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
              <p>© 2026 Smart Vending Solutions. All rights reserved.</p>
              <div className="flex gap-6">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

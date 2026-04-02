"use client";

import { Filter, Search, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { useLocale } from "next-intl";
import { useState } from "react";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ProductCard } from "../components/product-card";
import { useContentOverrides } from "../store/use-vending-store";

const CATEGORIES = [
  { id: "all", label: { zh: "全部", en: "All" } },
  { id: "featured", label: { zh: "店长推荐", en: "Featured" } },
  { id: "bento", label: { zh: "精致便当", en: "Bento Boxes" } },
  { id: "snack", label: { zh: "能量小食", en: "Snacks" } },
  { id: "drink", label: { zh: "清爽饮品", en: "Drinks" } },
];

export function MenuView() {
  const locale = useLocale();
  const { menu } = useContentOverrides();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menu.filter((item) => {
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

  return (
    <div className="pb-24">
      {/* Hero Header */}
      <section className="bg-muted/30 py-20 border-b border-border/40">
        <div className="container mx-auto px-6">
          <SectionHeading
            eyebrow={locale === "zh" ? "探索美味" : "Explore Flavors"}
            title={locale === "zh" ? "全时段新鲜菜单" : "All-Day Fresh Menu"}
            description={
              locale === "zh"
                ? "从晨间元气早餐到深夜暖心宵夜，智能终端为您锁住每一份新鲜。"
                : "From morning energy to late-night comfort, our smart vending keeps it fresh for you."
            }
            className="mb-12"
          />

          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder={locale === "zh" ? "搜索餐品..." : "Search menu..."}
                className="w-full h-14 pl-12 pr-6 rounded-2xl bg-background border border-border/60 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/40 transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex bg-background p-1.5 rounded-2xl border border-border/60 shadow-sm w-full md:w-auto overflow-x-auto whitespace-nowrap scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
                    activeCategory === cat.id
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                  )}
                >
                  {locale === "zh" ? cat.label.zh : cat.label.en}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="h-14 w-14 rounded-2xl bg-background border border-border/60 flex items-center justify-center hover:bg-muted/50 transition-all shadow-sm shrink-0"
            >
              <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <ShoppingBag className="h-5 w-5 text-emerald-500" />
              {activeCategory === "all"
                ? locale === "zh"
                  ? "所有餐品"
                  : "All Items"
                : locale === "zh"
                  ? CATEGORIES.find((c) => c.id === activeCategory)?.label.zh
                  : CATEGORIES.find((c) => c.id === activeCategory)?.label.en}
              <span className="text-sm font-normal text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                {filteredItems.length}
              </span>
            </h3>
            <div className="text-sm text-muted-foreground hidden sm:block">
              {locale === "zh"
                ? "价格已含配送费与包装"
                : "Prices include delivery & pack"}
            </div>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredItems.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="py-32 flex flex-col items-center text-center">
              <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mb-6">
                <Filter className="h-10 w-10 text-muted-foreground/40" />
              </div>
              <h4 className="text-2xl font-bold mb-2">
                {locale === "zh" ? "暂无符合条件的餐品" : "No items found"}
              </h4>
              <p className="text-muted-foreground max-w-sm">
                {locale === "zh"
                  ? "请尝试更改筛选条件或检查搜索词。"
                  : "Try changing filters or search terms."}
              </p>
              <Button
                variant="outline"
                className="mt-8 rounded-full"
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
              >
                {locale === "zh" ? "清除所有筛选" : "Clear all filters"}
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Promotion Banner */}
      <div className="container mx-auto px-6">
        <div className="p-1.5 rounded-[2.5rem] bg-linear-to-r from-emerald-600 via-sky-600 to-indigo-600 shadow-2xl">
          <div className="bg-background/95 backdrop-blur-xl rounded-[2.25rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 border border-white/10">
            <div className="flex-1">
              <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 mb-6 py-1.5 px-4 rounded-full border-emerald-500/20">
                {locale === "zh" ? "限时特惠" : "Limited Offer"}
              </Badge>
              <h3 className="text-3xl md:text-5xl font-black tracking-tight mb-6 leading-tight">
                {locale === "zh" ? "充值 100 送 20" : "Get $20 on $100 Load"}
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-lg mb-8">
                {locale === "zh"
                  ? "现在注册数字会员并完成首笔充值，即可享受全场餐品 8.8 折优惠，支持多城市联保。"
                  : "Join digital membership today and get 12% off on all items across major cities."}
              </p>
              <Button
                size="lg"
                className="rounded-full px-10 h-14 bg-emerald-600 hover:bg-emerald-500 shadow-xl shadow-emerald-500/20 text-lg font-bold"
              >
                {locale === "zh" ? "立即领取" : "Claim Now"}
              </Button>
            </div>
            <div className="relative aspect-square w-full max-w-[320px] md:max-w-md shrink-0">
              <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full animate-pulse" />
              <div className="relative z-10 w-full h-full rounded-[3rem] bg-linear-to-br from-muted/50 to-muted border border-border/40 overflow-hidden shadow-2xl flex items-center justify-center text-6xl font-black text-emerald-500/10 select-none">
                SALE
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

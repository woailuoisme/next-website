"use client";

import { Filter, Search, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/features/menu/components/product-card";
import { useMenuFilters } from "@/features/menu/hooks/use-menu-filters";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "all", label: { zh: "全部", en: "All" } },
  { id: "featured", label: { zh: "店长推荐", en: "Featured" } },
  { id: "signature", label: { zh: "主打套餐", en: "Signature Sets" } },
  { id: "home-style", label: { zh: "家常快火", en: "Home-style" } },
  { id: "light", label: { zh: "健康轻食", en: "Healthy Light" } },
];

export function MenuView() {
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    filteredItems,
    locale,
  } = useMenuFilters();

  return (
    <div className="relative pb-24">
      {/* Hero Header avec effet de profondeur */}
      <section className="relative bg-muted/20 py-24 border-b border-border/40 overflow-hidden">
        <div className="absolute top-0 right-0 w-[40%] h-full bg-emerald-500/5 blur-[120px] -z-10" />
        <div className="container mx-auto px-6">
          <SectionHeading
            eyebrow={locale === "zh" ? "探索美味" : "Explore Flavors"}
            title={locale === "zh" ? "全时段新鲜菜单" : "All-Day Fresh Menu"}
            description={
              locale === "zh"
                ? "从晨间元气早餐到深夜暖心宵夜，智能终端为您锁住每一份新鲜。"
                : "From morning energy to late-night comfort, our smart vending keeps it fresh for you."
            }
            className="mb-14"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col lg:flex-row gap-8 items-center"
          >
            <div className="relative w-full lg:max-w-xl">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground/50" />
              <input
                type="text"
                placeholder={
                  locale === "zh"
                    ? "搜索餐品名称、食材或标签..."
                    : "Search items, ingredients, tags..."
                }
                className="w-full h-16 pl-14 pr-8 rounded-[1.5rem] bg-background border border-border/60 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/40 transition-all shadow-xl font-medium text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="relative flex bg-white/5 backdrop-blur-xl p-2 rounded-[1.5rem] border border-white/10 shadow-xl w-full lg:w-auto overflow-x-auto whitespace-nowrap scrollbar-hide gap-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 active:scale-95",
                    activeCategory === cat.id
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/10",
                  )}
                >
                  {locale === "zh" ? cat.label.zh : cat.label.en}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="h-16 w-16 rounded-[1.5rem] bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all shadow-xl shrink-0 group"
            >
              <SlidersHorizontal className="h-6 w-6 text-muted-foreground group-hover:text-emerald-500 transition-colors" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Product Grid avec AnimatePresence */}
      <section className="relative py-20 min-h-[60vh]">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-2xl font-black flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <ShoppingBag className="h-6 w-6 text-emerald-500" />
              </div>
              {activeCategory === "all"
                ? locale === "zh"
                  ? "发现美味"
                  : "Discover Meals"
                : locale === "zh"
                  ? CATEGORIES.find((c) => c.id === activeCategory)?.label.zh
                  : CATEGORIES.find((c) => c.id === activeCategory)?.label.en}
              <Badge
                variant="secondary"
                className="rounded-lg px-3 py-1 font-bold"
              >
                {filteredItems.length}
              </Badge>
            </h3>
            <div className="hidden sm:flex items-center gap-2 text-sm font-bold text-muted-foreground/60 uppercase tracking-widest">
              <span>Prices include tax & packing</span>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredItems.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
              >
                {filteredItems.map((item) => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="py-40 flex flex-col items-center text-center"
              >
                <div className="h-24 w-24 rounded-full bg-muted/50 flex items-center justify-center mb-8 shadow-inner">
                  <Filter className="h-12 w-12 text-muted-foreground/30" />
                </div>
                <h4 className="text-3xl font-black mb-4">
                  {locale === "zh" ? "未能找到相关餐品" : "No items matches"}
                </h4>
                <p className="text-muted-foreground max-w-sm text-lg font-medium">
                  {locale === "zh"
                    ? "换个关键词或者筛选条件试试吧，美味总会有的。"
                    : "Try changing filters or search terms. Good food is coming."}
                </p>
                <Button
                  variant="outline"
                  className="mt-12 rounded-2xl px-10 h-14 font-black border-2 hover:bg-emerald-500/5 hover:border-emerald-500/20"
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                >
                  {locale === "zh" ? "重置所有筛选" : "Reset Filters"}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Promotion Banner - Enhanced with high contrast */}
      <div className="container mx-auto px-6">
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="p-1 rounded-[3.5rem] bg-linear-to-r from-emerald-600 via-sky-600 to-indigo-600 shadow-3xl"
        >
          <div className="bg-zinc-950 rounded-[3.25rem] p-12 md:p-24 flex flex-col lg:flex-row items-center justify-between gap-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_20%,rgba(16,185,129,0.1),transparent)]" />

            <div className="flex-1 relative z-10 text-center lg:text-left">
              <Badge className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 mb-8 py-2 px-6 rounded-full border-emerald-500/30 font-black tracking-widest uppercase">
                {locale === "zh" ? "限时特惠" : "Limited Offer"}
              </Badge>
              <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8 leading-[0.9]">
                {locale === "zh" ? (
                  <>
                    充值 <span className="text-emerald-500">100</span> 送{" "}
                    <span className="text-sky-400">20</span>
                  </>
                ) : (
                  <>
                    Get <span className="text-emerald-500">$20</span> Extra on{" "}
                    <span className="text-sky-400">$100</span>
                  </>
                )}
              </h3>
              <p className="text-zinc-400 text-xl leading-relaxed max-w-xl mb-12 font-medium">
                {locale === "zh"
                  ? "现在注册数字会员并完成首笔充值，即可享受全场餐品 8.8 折优惠，支持多城市联保。"
                  : "Join digital membership today and get 12% off on all items across major cities."}
              </p>
              <Button
                size="lg"
                className="rounded-2xl px-12 h-16 bg-white text-zinc-950 hover:bg-zinc-200 shadow-2xl font-black text-xl active:scale-95"
              >
                {locale === "zh" ? "立即领取" : "Claim Now"}
              </Button>
            </div>

            <div className="relative aspect-square w-full max-w-[320px] lg:max-w-md shrink-0">
              <div className="absolute inset-0 bg-emerald-500/20 blur-[100px] rounded-full animate-pulse" />
              <div className="relative z-10 w-full h-full rounded-[3.5rem] bg-linear-to-br from-white/10 to-transparent border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center text-7xl font-black text-emerald-500/20 select-none backdrop-blur-md">
                SALE
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

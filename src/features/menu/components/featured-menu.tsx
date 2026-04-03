"use client";

import { ArrowRight, Flame } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/features/menu/components/product-card";
import { Link } from "@/i18n/routing";
import { useContentOverrides } from "@/shared/store/use-meal-store";

export function FeaturedMenu() {
  const t_intl = useTranslations("home");
  const t_common = useTranslations("common");
  const locale = useLocale();
  const { menu } = useContentOverrides();

  const featuredItems = menu
    .filter((item) => item.featured && item.available)
    .slice(0, 3);

  return (
    <section className="relative py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            eyebrow={locale === "zh" ? "人气推荐" : "Popular"}
            title={t_intl("featuredTitle")}
            description={t_intl("featuredDesc")}
          />
          <Button
            variant="ghost"
            className="rounded-full group hover:bg-emerald-500/10 hover:text-emerald-600 transition-all"
            asChild
          >
            <Link href="/menu">
              {locale === "zh" ? "浏览完整菜单" : "Full Menu"}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredItems.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>

        <div className="p-8 rounded-[2.5rem] bg-zinc-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 opacity-10 blur-2xl bg-emerald-500 rounded-full group-hover:scale-150 transition-transform duration-1000" />
          <div className="flex gap-6 items-center relative z-10">
            <div className="h-16 w-16 rounded-3xl bg-emerald-500 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
              <Flame className="h-8 w-8 text-zinc-900" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">
                {locale === "zh"
                  ? "想吃点热乎的？"
                  : "Hungry for something hot?"}
              </h3>
              <p className="text-zinc-400 max-w-sm">
                {locale === "zh"
                  ? "终端内置专业级微波组件，每一份简餐都能在60秒内达到完美食用温度。"
                  : "Built-in professional microwave modules bring every meal to the perfect temp in 60s."}
              </p>
            </div>
          </div>
          <Button
            size="lg"
            className="rounded-full px-8 bg-white text-zinc-900 hover:bg-zinc-200 transition-all h-14 font-bold relative z-10 w-full md:w-auto"
            asChild
          >
            <Link href="/menu">{t_common("orderNow")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

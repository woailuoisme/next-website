"use client";

import { ArrowRight, Play, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { t } from "../content/i18n";
import { useContentOverrides } from "../store/use-vending-store";
import type { Locale } from "../types";

export function HomeHero() {
  const t_intl = useTranslations("home");
  const t_common = useTranslations("common");
  const locale = useLocale();
  const { brand } = useContentOverrides();

  return (
    <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-[60%] h-[80%] bg-linear-to-br from-emerald-500/10 via-transparent to-transparent blur-3xl opacity-60" />
      <div className="absolute bottom-0 left-0 -z-10 w-[40%] h-[60%] bg-linear-to-tr from-sky-500/10 via-transparent to-transparent blur-3xl opacity-40" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Badge
            variant="outline"
            className="mb-8 rounded-full py-1.5 px-4 bg-emerald-500/5 border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-medium"
          >
            <Sparkles className="mr-2 h-3.5 w-3.5" />
            {locale === "zh"
              ? "科技驱动的美食革命"
              : "AI-Powered Dining Revolution"}
          </Badge>
        </motion.div>

        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.15]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        >
          <span className="block text-foreground">{t_intl("title")}</span>
          <span className="block bg-clip-text text-transparent bg-linear-to-r from-emerald-600 via-emerald-500 to-sky-600 dark:from-emerald-400 dark:to-sky-400">
            {t(brand.headline, locale as Locale)}
          </span>
        </motion.h1>

        <motion.p
          className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          {t_intl("description")}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          <Button
            size="lg"
            className="rounded-full px-8 bg-emerald-600 hover:bg-emerald-500 h-14 text-base shadow-xl shadow-emerald-500/20 w-full sm:w-auto transition-all"
            asChild
          >
            <Link href="/menu">
              {t_common("orderNow")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="rounded-full px-8 h-14 text-base w-full sm:w-auto hover:bg-muted/50 transition-all"
            asChild
          >
            <Link href="/story">
              <Play className="mr-2 h-4 w-4 fill-current" />
              {t_common("viewStory")}
            </Link>
          </Button>
        </motion.div>

        {/* Floating cards / Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
        >
          {[
            {
              icon: <Zap className="h-6 w-6 text-emerald-500" />,
              title: locale === "zh" ? "60s 即刻上餐" : "60s Instant Heat",
              desc:
                locale === "zh"
                  ? "全自动微波精准温控"
                  : "Auto-temp microwave tech",
            },
            {
              icon: <Sparkles className="h-6 w-6 text-sky-500" />,
              title: locale === "zh" ? "每日新鲜到柜" : "Daily Freshness",
              desc:
                locale === "zh"
                  ? "严选食材，全程冷链"
                  : "Selected ingredients, cold chain",
            },
            {
              icon: <ArrowRight className="h-6 w-6 text-emerald-500" />,
              title: locale === "zh" ? "24/7 开放营业" : "Open 24/7",
              desc:
                locale === "zh"
                  ? "无人零售，随时随地"
                  : "Unmanned, any time, any where",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-3xl border border-border/40 bg-background/50 backdrop-blur-sm hover:border-emerald-500/20 hover:bg-muted/30 transition-all text-left flex items-start gap-4"
            >
              <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-snug">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

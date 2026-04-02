"use client";

import { ArrowRight, Play, Sparkles, Zap } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { t } from "../content/i18n";
import { useContentOverrides } from "../store/use-meal-store";
import type { Locale } from "../types";

export function HomeHero() {
  const t_intl = useTranslations("home");
  const t_common = useTranslations("common");
  const locale = useLocale();
  const { brand } = useContentOverrides();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-40 min-h-[90vh] flex items-center"
    >
      {/* Background decoration with multiple layers */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[70%] bg-linear-to-br from-emerald-500/20 via-sky-500/10 to-transparent blur-[120px] opacity-70 animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-linear-to-tr from-indigo-500/20 via-emerald-500/10 to-transparent blur-[120px] opacity-50" />
        <div className="absolute top-[20%] left-[20%] w-[30%] h-[30%] bg-emerald-400/10 blur-[100px] rounded-full" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Badge
              variant="outline"
              className="mb-8 rounded-full py-2 px-5 bg-white/5 backdrop-blur-md border-white/10 text-emerald-600 dark:text-emerald-400 font-bold tracking-wide shadow-sm"
            >
              <Sparkles className="mr-2 h-4 w-4 animate-spin-slow" />
              {locale === "zh"
                ? "科技驱动的美食革命"
                : "AI-Powered Dining Revolution"}
            </Badge>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-10 leading-[0.95]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="block text-foreground drop-shadow-sm">
              {t_intl("title")}
            </span>
            <span className="block bg-clip-text text-transparent bg-linear-to-r from-emerald-600 via-emerald-400 to-sky-600 dark:from-emerald-300 dark:via-emerald-400 dark:to-sky-400 pb-2">
              {t(brand.headline, locale as Locale)}
            </span>
          </motion.h1>

          <motion.p
            className="max-w-2xl mx-auto text-lg md:text-2xl text-muted-foreground/80 leading-relaxed mb-14 font-medium"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {t_intl("description")}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button
              size="lg"
              className="rounded-2xl px-10 bg-emerald-600 hover:bg-emerald-500 h-16 text-lg font-bold shadow-2xl shadow-emerald-500/30 w-full sm:w-auto transition-all active:scale-[0.98]"
              asChild
            >
              <Link href="/menu">
                {t_common("orderNow")}
                <ArrowRight className="ml-3 h-6 w-6" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-2xl px-10 h-16 text-lg font-bold w-full sm:w-auto bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 transition-all active:scale-[0.98]"
              asChild
            >
              <Link href="/story">
                <Play className="mr-3 h-5 w-5 fill-current" />
                {t_common("viewStory")}
              </Link>
            </Button>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {[
              {
                icon: <Zap className="h-7 w-7 text-emerald-500" />,
                title: locale === "zh" ? "60s 即刻上餐" : "60s Instant Heat",
                desc:
                  locale === "zh"
                    ? "全自动微波精准温控，锁住水分与真味"
                    : "Precision temperature control for perfect taste",
                accent: "emerald",
              },
              {
                icon: <Sparkles className="h-7 w-7 text-sky-500" />,
                title: locale === "zh" ? "每日新鲜到柜" : "Daily Freshness",
                desc:
                  locale === "zh"
                    ? "严选当季食材，全程冷链，每日凌晨配送"
                    : "Seasonal selection, cold chain delivery daily",
                accent: "sky",
              },
              {
                icon: <ArrowRight className="h-7 w-7 text-emerald-500" />,
                title: locale === "zh" ? "24/7 开放营业" : "Open 24/7",
                desc:
                  locale === "zh"
                    ? "无人零售体验，城市中永不打烊的深夜食堂"
                    : "Unmanned, automated, your midnight kitchen",
                accent: "indigo",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group p-8 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl shadow-xl hover:bg-white/10 transition-all text-left flex flex-col items-start gap-5 relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-${item.accent}-500/5 blur-3xl group-hover:bg-${item.accent}-500/10 transition-colors`}
                />
                <div className="h-16 w-16 rounded-[1.25rem] bg-white/10 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground/70 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

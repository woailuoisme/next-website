"use client";

import { Award, Heart, Leaf, MapPin, ShieldCheck, Users } from "lucide-react";
import { useLocale } from "next-intl";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";

export function StoryView() {
  const locale = useLocale();

  const values = [
    {
      icon: <ShieldCheck className="h-8 w-8 text-emerald-500" />,
      title: locale === "zh" ? "品质至上" : "Quality First",
      description:
        locale === "zh"
          ? "全程冷链管控，中央厨房统一标准，确保每一口都是工业级安全的美味。"
          : "Cold chain control and central kitchen standards ensure every bite is safe and delicious.",
    },
    {
      icon: <Leaf className="h-8 w-8 text-sky-500" />,
      title: locale === "zh" ? "绿色环保" : "Eco-Friendly",
      description:
        locale === "zh"
          ? "采用可降解餐具，通过智能预测算法减少食物浪费，助力智慧城市可持续发展。"
          : "Using biodegradable utensils and AI algorithms to reduce food waste for sustainable cities.",
    },
    {
      icon: <Heart className="h-8 w-8 text-pink-500" />,
      title: locale === "zh" ? "以人为本" : "Human-Centric",
      description:
        locale === "zh"
          ? "为忙碌的都市人提供有温度的食物，让快捷与品质不再互为代价。"
          : "Providing warm food for busy city dwellers, where speed meets quality seamlessly.",
    },
  ];

  return (
    <div className="pb-24">
      {/* Intro Section */}
      <section className="py-20 bg-muted/20 border-b border-border/40">
        <div className="container mx-auto px-6">
          <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 mb-6 py-1.5 px-4 rounded-full border-emerald-500/20">
            SINCE 2026
          </Badge>
          <SectionHeading
            eyebrow={locale === "zh" ? "我们的故事" : "Our Story"}
            title={
              locale === "zh"
                ? "用科技重塑城市用餐体验"
                : "Reshaping Urban Dining with Technology"
            }
            description={
              locale === "zh"
                ? "在这个快节奏的时代，我们相信品质从未由于快捷而妥协。Smart MealSite 致力于让每个人都能在60秒内享受到热腾腾、健康且精致的美味简餐。"
                : "In this fast-paced era, we believe quality shouldn't be compromised for speed. Smart MealSite brings you hot, healthy meals in just 60 seconds."
            }
            className="mb-0"
          />
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
                {locale === "zh"
                  ? "不仅仅是一台自动售餐机，更是您的私人中央厨房。"
                  : "More than a vending machine, it's your personal central kitchen."}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {locale === "zh"
                  ? "我们的初衷非常简单：解决城市白领、加班族和学生们的“吃好饭”难题。通过自研的智能温控仓储技术与极致的自动化加热方案，我们将高标准的餐厅口感搬到了写字楼、地铁站、校园和医院。"
                  : "Our mission is simple: solving the 'good meal' challenge for busy professionals and students. Through smart temperature control and automation, we bring restaurant-quality taste to offices, campuses, and hospitals."}
              </p>
              <div className="grid grid-cols-2 gap-8 py-8 border-y border-border/40">
                <div>
                  <div className="text-4xl font-black text-emerald-600 mb-2">
                    10+
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-widest">
                    {locale === "zh" ? "覆盖城市" : "Cities"}
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-black text-emerald-600 mb-2">
                    500+
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-widest">
                    {locale === "zh" ? "智能终端" : "Terminals"}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full translate-x-12 translate-y-12" />
              <div className="relative aspect-square rounded-[3rem] bg-linear-to-br from-emerald-600 to-sky-600 overflow-hidden shadow-2xl flex items-center justify-center">
                <div className="text-white flex flex-col items-center gap-4">
                  <Award size={80} strokeWidth={1} className="opacity-50" />
                  <span className="text-2xl font-black opacity-30 select-none">
                    SMART DINING
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-zinc-900 text-white rounded-[4rem] mx-6">
        <div className="container mx-auto px-6">
          <SectionHeading
            eyebrow={locale === "zh" ? "核心价值" : "Core Values"}
            title={locale === "zh" ? "我们坚持的信念" : "What We Believe In"}
            description={
              locale === "zh"
                ? "科技是为了生活得更美好，而不仅仅是效率。"
                : "Technology is for a better life, not just efficiency."
            }
            className="items-center text-center invert mb-20"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((value) => (
              <div
                key={value.title}
                className="flex flex-col items-center text-center p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-emerald-500/40 transition-all group"
              >
                <div className="h-20 w-20 rounded-[2rem] bg-zinc-800 flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 group-hover:shadow-emerald-500/20 transition-all duration-500">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-zinc-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community / Map Section Idea */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            {locale === "zh"
              ? "寻找您身边的 Smart MealSite"
              : "Find Smart MealSite Near You"}
          </h2>
          <p className="text-lg text-muted-foreground mb-12">
            {locale === "zh"
              ? "我们正在快速扩张。从写字楼到居民区，Smart MealSite 就在您的楼下，为您守候每一份温暖。"
              : "We are expanding fast. From offices to residential areas, the next great meal is just around the corner."}
          </p>
          <div className="p-12 rounded-[3.5rem] bg-muted border border-border/40 flex flex-col sm:flex-row items-center justify-center gap-12 shadow-inner">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-white shadow-xl flex items-center justify-center text-emerald-600">
                <MapPin size={24} />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                  {locale === "zh" ? "当前可用" : "Available In"}
                </div>
                <div className="text-2xl font-black">
                  BEIJING / SHANGHAI / SHENZHEN
                </div>
              </div>
            </div>
            <div className="h-12 w-px bg-border/40 hidden sm:block" />
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-white shadow-xl flex items-center justify-center text-sky-600">
                <Users size={24} />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                  {locale === "zh" ? "累计服务" : "Served"}
                </div>
                <div className="text-2xl font-black">1.2 MILLION+ USERS</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

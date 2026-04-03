"use client";

import Autoplay from "embla-carousel-autoplay";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useLocale } from "next-intl";
import * as React from "react";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const REVIEWS = [
  {
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1200",
    title: { zh: "星级主厨配方", en: "Michelin Chef Recipes" },
    desc: {
      zh: "每一份餐品均由资深营养师与星级主厨联合研发，确保口味与营养的完美平衡。",
      en: "Every meal is co-developed by senior nutritionists and star chefs for perfect balance.",
    },
    tag: { zh: "品质保证", en: "Quality First" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1200",
    title: { zh: "产地直供食材", en: "Farm-to-Table" },
    desc: {
      zh: "坚持搜寻全球优质原产地，从田间到终端，全程冷链物流闭环，鲜度触手可及。",
      en: "Directly sourced from global origins with full cold-chain logistics for maximum freshness.",
    },
    tag: { zh: "新鲜直达", en: "Always Fresh" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200",
    title: { zh: "极致加热技术", en: "Smart Heating" },
    desc: {
      zh: "专利三级锁鲜加热算法，根据餐品材质自动调节波长，复刻现出锅的绝佳口感。",
      en: "Patented lock-fresh algorithms adjust heating automatically to replicate restaurant taste.",
    },
    tag: { zh: "黑科技", en: "Smart Tech" },
  },
];

export function ProductCarousel() {
  const locale = useLocale() as "zh" | "en";
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  );

  React.useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="py-16 bg-background overflow-hidden relative">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-500/5 dark:bg-emerald-500/2 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <Carousel
          setApi={setApi}
          plugins={[plugin.current]}
          className="w-full"
          opts={{
            align: "start",
            loop: true,
            duration: 60,
          }}
        >
          <div className="flex flex-col lg:flex-row items-end justify-between mb-8 gap-8">
            <SectionHeading
              eyebrow={locale === "zh" ? "匠心呈现" : "Craftsmanship"}
              title={
                locale === "zh" ? "不仅仅是一份简餐" : "More Than Just a Meal"
              }
              description={
                locale === "zh"
                  ? "探索智能终端背后的美食哲学与极致科技。"
                  : "Explore the food philosophy and technology behind our terminals."
              }
            />

            <div className="flex items-center gap-6 pb-4">
              <div className="flex gap-2">
                {REVIEWS.map((_, i) => (
                  <div
                    key={`indicator-${REVIEWS[i].title.en}`}
                    className={cn(
                      "h-1.5 transition-all duration-500 rounded-full",
                      current === i
                        ? "w-12 bg-emerald-500"
                        : "w-4 bg-zinc-200 dark:bg-zinc-800",
                    )}
                  />
                ))}
              </div>
              <div className="hidden lg:flex gap-3">
                <CarouselPrevious className="static translate-y-0 h-14 w-14 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-foreground hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-all duration-300" />
                <CarouselNext className="static translate-y-0 h-14 w-14 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-foreground hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-all duration-300" />
              </div>
            </div>
          </div>
          <CarouselContent className="-ml-8">
            {REVIEWS.map((item, index) => (
              <CarouselItem
                key={item.title.en}
                className="pl-8 md:basis-full lg:basis-full relative"
              >
                <div className="flex flex-col lg:flex-row gap-12 items-stretch">
                  {/* Image Part - High Impact */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="relative flex-1 aspect-video lg:aspect-auto min-h-[300px] lg:min-h-[400px] rounded-[2rem] overflow-hidden group shadow-2xl"
                  >
                    <Image
                      src={item.image}
                      alt={item.title[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                      className="object-cover transition-transform duration-[2s] group-hover:scale-110"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    {/* Floating Tech Tag */}
                    <div className="absolute top-8 left-8">
                      <Badge className="bg-emerald-500 text-black font-black px-6 py-2 rounded-2xl border-none shadow-xl transform -rotate-2">
                        {item.tag[locale]}
                      </Badge>
                    </div>
                  </motion.div>

                  {/* Content Part - Elegant Detail */}
                  <div className="lg:w-[450px] flex flex-col justify-center">
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2, duration: 0.8 }}
                      className="relative p-10 md:p-14 bg-white/60 dark:bg-zinc-900/50 backdrop-blur-3xl rounded-[3.5rem] border border-zinc-200 dark:border-white/5 shadow-3xl"
                    >
                      {/* Decoration */}
                      <div className="absolute -top-3 -left-3 w-10 h-10 bg-emerald-500/10 rounded-xl -z-10 animate-pulse" />

                      <span className="text-emerald-500 font-black tracking-widest uppercase text-[10px] block mb-2">
                        Case Study 0{index + 1}
                      </span>

                      <h3 className="text-2xl md:text-3xl font-black text-foreground mb-4 tracking-tighter leading-tight">
                        {item.title[locale]}
                      </h3>

                      <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-medium mb-6">
                        {item.desc[locale]}
                      </p>

                      <button
                        type="button"
                        className="group/btn relative inline-flex items-center gap-2.5 text-foreground font-bold text-base"
                      >
                        <span className="relative z-10">了解更多详情</span>
                        <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center group-hover/btn:w-full transition-all duration-500 overflow-hidden">
                          <ArrowRight className="w-5 h-5 text-white group-hover/btn:translate-x-1.5 transition-transform" />
                        </div>
                      </button>
                    </motion.div>

                    {/* Progress Stats or small feature list could go here */}
                    <div className="mt-6 flex gap-6 px-6">
                      <div className="flex flex-col">
                        <span className="text-foreground font-black text-xl tracking-tight">
                          100%
                        </span>
                        <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
                          Freshness
                        </span>
                      </div>
                      <div className="w-px h-10 bg-zinc-200 dark:bg-zinc-800" />
                      <div className="flex flex-col">
                        <span className="text-foreground font-black text-xl tracking-tight">
                          3 min
                        </span>
                        <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
                          Ready Time
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

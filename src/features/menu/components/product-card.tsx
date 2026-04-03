"use client";

import { ChevronRight, Flame, Info } from "lucide-react";
import { motion } from "motion/react";
import { useLocale } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { MenuItem } from "@/shared/types";

interface ProductCardProps {
  item: MenuItem;
}

export function ProductCard({ item }: ProductCardProps) {
  const locale = useLocale();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card className="group overflow-hidden rounded-[3rem] border-white/10 bg-white/5 backdrop-blur-xl hover:shadow-3xl hover:shadow-emerald-500/10 transition-all duration-500 border relative">
        <div className="relative aspect-square overflow-hidden">
          {/* Enhanced Image Placeholder */}
          <div className="absolute inset-0 bg-linear-to-br from-emerald-500/20 via-sky-500/10 to-indigo-500/20 group-hover:scale-110 transition-transform duration-1000">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Flame className="h-20 w-20 text-emerald-500/30 animate-pulse" />
            </div>
          </div>

          {/* Status Badges with Glassmorphism */}
          <div className="absolute top-5 left-5 flex flex-col gap-3 z-10">
            {item.featured && (
              <Badge className="bg-amber-500/90 text-white backdrop-blur-md border-none shadow-xl shadow-amber-500/20 rounded-xl py-1.5 px-4 font-bold tracking-tight">
                {locale === "zh" ? "人气主打" : "Bestseller"}
              </Badge>
            )}
            {item.stock < 5 && item.stock > 0 && (
              <Badge className="bg-red-500/90 text-white backdrop-blur-md rounded-xl py-1.5 px-4 border-none font-bold">
                {locale === "zh"
                  ? `仅剩 ${item.stock} 份`
                  : `Only ${item.stock} left`}
              </Badge>
            )}
          </div>

          <motion.div
            whileHover={{ scale: 1.1 }}
            className="absolute bottom-5 right-5 h-12 w-12 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-help"
          >
            <Info size={22} />
          </motion.div>
        </div>

        <CardContent className="p-8 pb-4">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-black group-hover:text-emerald-500 transition-colors leading-tight">
              {item.name[locale as "zh" | "en"]}
            </h3>
          </div>
          <p className="text-muted-foreground/70 text-sm line-clamp-2 leading-relaxed mb-6 h-10 font-medium">
            {item.description[locale as "zh" | "en"]}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {item.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-widest font-black text-muted-foreground/60 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="text-2xl font-black text-emerald-500 p-1">
              ¥{item.price}
            </span>
          </div>
        </CardContent>

        <CardFooter className="px-8 pb-10 pt-4">
          <Button
            className="w-full rounded-2xl bg-emerald-600 hover:bg-emerald-500 shadow-xl shadow-emerald-500/30 h-14 text-base font-black group/btn transition-all active:scale-[0.98]"
            disabled={!item.available || item.stock === 0}
            type="button"
          >
            {item.available && item.stock > 0 ? (
              <>
                {locale === "zh" ? "立即取餐" : "Order Now"}
                <ChevronRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
              </>
            ) : locale === "zh" ? (
              "已售罄"
            ) : (
              "Sold Out"
            )}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

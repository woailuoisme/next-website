"use client";

import { ChevronRight, Flame, Info } from "lucide-react";
import { useLocale } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { MenuItem } from "../types";

interface ProductCardProps {
  item: MenuItem;
}

export function ProductCard({ item }: ProductCardProps) {
  const locale = useLocale();

  return (
    <Card className="group overflow-hidden rounded-[2.5rem] border-border/40 bg-background/50 backdrop-blur-sm hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 border hover:border-emerald-500/20">
      <div className="relative aspect-4/3 overflow-hidden">
        {/* Placeholder for image */}
        <div className="absolute inset-0 bg-linear-to-br from-emerald-500/10 to-sky-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
          <Flame className="h-16 w-16 text-emerald-500/20" />
        </div>

        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {item.featured && (
            <Badge className="bg-amber-500 text-white border-none shadow-lg shadow-amber-500/20 rounded-full py-1 px-3">
              {locale === "zh" ? "人气主打" : "Bestseller"}
            </Badge>
          )}
          {item.stock < 5 && item.stock > 0 && (
            <Badge
              variant="destructive"
              className="rounded-full py-1 px-3 border-none"
            >
              {locale === "zh"
                ? `仅剩 ${item.stock} 份`
                : `Only ${item.stock} left`}
            </Badge>
          )}
        </div>

        <div className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Info size={18} />
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold group-hover:text-emerald-600 transition-colors">
            {item.name[locale as "zh" | "en"]}
          </h3>
          <span className="text-xl font-black text-emerald-600">
            ¥{item.price}
          </span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
          {item.description[locale as "zh" | "en"]}
        </p>
        <div className="flex flex-wrap gap-2 mb-2">
          {item.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardContent>

      <CardFooter className="px-6 pb-8 pt-0 gap-3">
        <Button
          className="flex-1 rounded-2xl bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-500/20 h-12 font-bold group/btn"
          disabled={!item.available || item.stock === 0}
          type="button"
        >
          {item.available && item.stock > 0 ? (
            <>
              {locale === "zh" ? "立即取餐" : "Order Now"}
              <ChevronRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
            </>
          ) : locale === "zh" ? (
            "已售罄"
          ) : (
            "Sold Out"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}

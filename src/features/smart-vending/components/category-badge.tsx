"use client";

import { useLocale } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CategoryBadgeProps {
  categoryId: string;
  className?: string;
}

export function CategoryBadge({ categoryId, className }: CategoryBadgeProps) {
  const locale = useLocale();

  const categoryLabels: Record<string, { zh: string; en: string }> = {
    signature: { zh: "主打", en: "Signature" },
    light: { zh: "轻食", en: "Light" },
    "home-style": { zh: "家常", en: "Home" },
    soup: { zh: "暖汤", en: "Soup" },
  };

  const label =
    categoryLabels[categoryId]?.[locale as "zh" | "en"] || categoryId;

  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider",
        categoryId === "signature"
          ? "border-amber-500/20 bg-amber-500/5 text-amber-600"
          : "border-emerald-500/20 bg-emerald-500/5 text-emerald-600",
        className,
      )}
    >
      {label}
    </Badge>
  );
}

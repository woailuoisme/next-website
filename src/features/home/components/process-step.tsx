import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
}

export function ProcessStep({
  number,
  title,
  description,
  icon,
  className,
}: ProcessStepProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col items-center text-center gap-4 p-6 rounded-3xl transition-all hover:bg-emerald-500/5",
        className,
      )}
    >
      <motion.div
        className="relative flex items-center justify-center h-20 w-20 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-500"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <span className="absolute -top-1 -right-1 flex items-center justify-center h-6 w-6 rounded-full bg-emerald-600 text-[0.65rem] font-bold text-white shadow-lg">
          {number}
        </span>
        {icon}
      </motion.div>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground/80 max-w-48">
          {description}
        </p>
      </div>

      {/* Connection line helper (displayed on lg screens between steps) */}
      <div className="hidden lg:block absolute top-10 -right-1/2 w-full h-px bg-border/20 z-0 after:content-[''] after:absolute after:right-0 after:-top-[3px] after:h-[7px] after:w-[7px] after:rounded-full after:bg-border/40" />
    </div>
  );
}

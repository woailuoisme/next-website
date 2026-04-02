import Balancer from "react-wrap-balancer";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <Badge
        variant="subtle"
        className="w-fit px-3 py-1 text-[0.65rem] uppercase tracking-[0.28em]"
      >
        {eyebrow}
      </Badge>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        <Balancer>{title}</Balancer>
      </h2>
      <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
        <Balancer>{description}</Balancer>
      </p>
    </div>
  );
}

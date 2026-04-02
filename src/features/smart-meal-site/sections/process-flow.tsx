import { Flame, QrCode, Smartphone, Utensils } from "lucide-react";
import { useLocale } from "next-intl";
import { SectionHeading } from "@/components/site/section-heading";
import { ProcessStep } from "../components/process-step";

export function ProcessFlow() {
  const locale = useLocale();

  const steps = [
    {
      number: 1,
      title: locale === "zh" ? "手机下单" : "Order on Phone",
      description:
        locale === "zh"
          ? "小程序提前选购，口味、主食随心选"
          : "Pre-order via mini-program with choice of taste and sides.",
      icon: <Smartphone className="h-10 w-10" />,
    },
    {
      number: 2,
      title: locale === "zh" ? "凭码取餐" : "Scan to Pickup",
      description:
        locale === "zh"
          ? "凭取餐码，到任意终端扫码即取"
          : "Use your code to pick up at any smart terminal.",
      icon: <QrCode className="h-10 w-10" />,
    },
    {
      number: 3,
      title: locale === "zh" ? "自动加热" : "Auto-Heating",
      description:
        locale === "zh"
          ? "商用微波 60s 极速复热，锁住新鲜"
          : "Commercial microwave heats in 60s, locking in freshness.",
      icon: <Flame className="h-10 w-10" />,
    },
    {
      number: 4,
      title: locale === "zh" ? "新鲜享用" : "Enjoy Fresh",
      description:
        locale === "zh"
          ? "即刻开启热气腾腾的美味盛宴"
          : "Immediately enjoy a steaming hot, delicious feast.",
      icon: <Utensils className="h-10 w-10" />,
    },
  ];

  return (
    <section className="relative py-24 container mx-auto px-6 flex flex-col gap-16">
      <div className="flex flex-col gap-4 text-center items-center">
        <SectionHeading
          eyebrow={locale === "zh" ? "取餐流程" : "How it Works"}
          title={
            locale === "zh"
              ? "简单四步，热餐即刻享用"
              : "4 steps to a fresh hot meal."
          }
          description={
            locale === "zh"
              ? "从云端订单到舌尖美味，全流程智能管控。"
              : "Smart control from cloud order to the first bite."
          }
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative overflow-hidden">
        {steps.map((step) => (
          <ProcessStep
            key={step.number}
            number={step.number}
            title={step.title}
            description={step.description}
            icon={step.icon}
          />
        ))}
      </div>
    </section>
  );
}

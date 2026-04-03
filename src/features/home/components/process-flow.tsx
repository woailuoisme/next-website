"use client";

import { Flame, QrCode, Smartphone, Utensils } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/site/section-heading";
import { ProcessStep } from "@/features/home/components/process-step";

export function ProcessFlow() {
  const t = useTranslations("home.flow");

  const steps = [
    {
      number: 1,
      title: t("step1Title"),
      description: t("step1Desc"),
      icon: <Smartphone className="h-10 w-10" />,
    },
    {
      number: 2,
      title: t("step2Title"),
      description: t("step2Desc"),
      icon: <QrCode className="h-10 w-10" />,
    },
    {
      number: 3,
      title: t("step3Title"),
      description: t("step3Desc"),
      icon: <Flame className="h-10 w-10" />,
    },
    {
      number: 4,
      title: t("step4Title"),
      description: t("step4Desc"),
      icon: <Utensils className="h-10 w-10" />,
    },
  ];

  return (
    <section className="relative py-24 container mx-auto px-6 flex flex-col gap-16">
      <div className="flex flex-col gap-4 text-center items-center">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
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

"use client";

import { CreditCard, Microwave, QrCode, UtensilsCrossed } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SectionHeading } from "@/components/site/section-heading";

export function ProcessSteps() {
  const t_intl = useTranslations("home");
  const locale = useLocale();

  const steps = [
    {
      icon: <QrCode className="h-8 w-8 text-emerald-500" />,
      title: locale === "zh" ? "扫码/选餐" : "Scan & Select",
      description:
        locale === "zh"
          ? "移动端扫码即刻预览当前售卖机内所有餐品与配料实时详情。"
          : "Scan the QR code to preview real-time inventory and ingredients on your phone.",
    },
    {
      icon: <CreditCard className="h-8 w-8 text-sky-500" />,
      title: locale === "zh" ? "极速支付" : "Express Pay",
      description:
        locale === "zh"
          ? "支持微信/支付宝一键支付，确认订单后系统将自动开始加热流程。"
          : "Secure checkout via WeChat or Alipay. System starts heating automatically.",
    },
    {
      icon: <Microwave className="h-8 w-8 text-emerald-500" />,
      title: locale === "zh" ? "全自动加热" : "Auto-Heating",
      description:
        locale === "zh"
          ? "内置工业级微波磁控管，只需等待60秒，餐品即可达到完美适口温度。"
          : "Built-in industrial microwave heaters. Wait just 60s for the perfect temperature.",
    },
    {
      icon: <UtensilsCrossed className="h-8 w-8 text-sky-500" />,
      title: locale === "zh" ? "开门取餐" : "Grab & Go",
      description:
        locale === "zh"
          ? "格口自动弹开，取出您的美味热餐，开启元气满满的一天。"
          : "The door opens automatically. Grab your hot meal and enjoy your day.",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-px bg-linear-to-r from-transparent via-border/60 to-transparent hidden lg:block" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20">
          <SectionHeading
            eyebrow={locale === "zh" ? "服务流程" : "Service Flow"}
            title={t_intl("processTitle")}
            description={t_intl("processDesc")}
            className="items-center text-center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, idx) => (
            <div key={step.title} className="group relative">
              {/* Arrow for desktop */}
              {idx < steps.length - 1 && (
                <div className="absolute top-12 left-full -translate-x-1/2 w-12 h-px bg-border/60 hidden lg:block" />
              )}

              <div className="flex flex-col items-center text-center">
                <div className="h-24 w-24 rounded-[2rem] bg-background border border-border/60 flex items-center justify-center mb-8 shadow-sm group-hover:border-emerald-500/20 group-hover:bg-muted/50 transition-all group-hover:scale-110 duration-500 relative z-10 overflow-hidden">
                  <div className="absolute inset-0 bg-linear-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {step.icon}
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl font-black text-black/5 dark:text-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -translate-y-2 group-hover:translate-y-0 select-none">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed px-4">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

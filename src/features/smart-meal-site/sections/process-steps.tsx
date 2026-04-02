"use client";

import { CreditCard, Microwave, QrCode, UtensilsCrossed } from "lucide-react";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { SectionHeading } from "@/components/site/section-heading";

export function ProcessSteps() {
  const t_intl = useTranslations("home");
  const locale = useLocale();

  const steps = [
    {
      icon: <QrCode className="h-10 w-10 text-emerald-500" />,
      title: locale === "zh" ? "扫码/选餐" : "Scan & Select",
      description:
        locale === "zh"
          ? "移动端扫码即刻预览当前售卖机内所有餐品与配料实时详情。"
          : "Scan the QR code to preview real-time inventory and ingredients on your phone.",
      accent: "emerald",
    },
    {
      icon: <CreditCard className="h-10 w-10 text-sky-500" />,
      title: locale === "zh" ? "极速支付" : "Express Pay",
      description:
        locale === "zh"
          ? "支持微信/支付宝一键支付，确认订单后系统将自动开始加热流程。"
          : "Secure checkout via WeChat or Alipay. System starts heating automatically.",
      accent: "sky",
    },
    {
      icon: <Microwave className="h-10 w-10 text-emerald-500" />,
      title: locale === "zh" ? "全自动加热" : "Auto-Heating",
      description:
        locale === "zh"
          ? "内置工业级微波磁控管，只需等待60秒，餐品即可达到完美适口温度。"
          : "Built-in industrial microwave heaters. Wait just 60s for the perfect temperature.",
      accent: "emerald",
    },
    {
      icon: <UtensilsCrossed className="h-10 w-10 text-sky-500" />,
      title: locale === "zh" ? "开门取餐" : "Grab & Go",
      description:
        locale === "zh"
          ? "格口自动弹开，取出您的美味热餐，开启元气满满的一天。"
          : "The door opens automatically. Grab your hot meal and enjoy your day.",
      accent: "sky",
    },
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-zinc-50 dark:bg-zinc-950/20">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-px bg-linear-to-r from-transparent via-emerald-500/10 to-transparent hidden lg:block" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-24 flex flex-col items-center">
          <SectionHeading
            eyebrow={locale === "zh" ? "服务流程" : "Service Flow"}
            title={t_intl("processTitle")}
            description={t_intl("processDesc")}
            className="items-center text-center max-w-3xl"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                delay: idx * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative"
            >
              <div className="flex flex-col items-center text-center">
                {/* Step Connector Label */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-5xl font-black text-emerald-500/5 select-none tracking-tighter group-hover:text-emerald-500/10 transition-colors duration-700">
                  STEP 0{idx + 1}
                </div>

                {/* Icon Container with Glassmorphism */}
                <div className="relative mb-10 h-28 w-28 rounded-[2.5rem] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shadow-2xl shadow-zinc-200/50 dark:shadow-none group-hover:scale-110 group-hover:-rotate-3 transition-all duration-700 cursor-default">
                  {/* Subtle Glow */}
                  <div
                    className={`absolute inset-0 bg-${step.accent}-500/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                  />

                  {/* Icon Wrapper */}
                  <div className="relative z-10 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl shadow-inner group-hover:bg-white dark:group-hover:bg-zinc-800 transition-colors">
                    {step.icon}
                  </div>

                  {/* Indicator Dot */}
                  <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-emerald-500 border-4 border-white dark:border-zinc-900 flex items-center justify-center text-[10px] font-black text-white shadow-lg">
                    {idx + 1}
                  </div>
                </div>

                <h3 className="text-2xl font-black mb-4 tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-muted-foreground/70 leading-relaxed max-w-[240px] font-medium text-sm">
                  {step.description}
                </p>

                {/* Desktop Arrow Connector */}
                {idx < steps.length - 1 && (
                  <div className="absolute top-14 left-[calc(100%-2rem)] w-16 h-px bg-linear-to-r from-emerald-500/20 to-transparent hidden lg:block">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 1, delay: idx * 0.2 + 0.5 }}
                      className="origin-left h-full w-full bg-emerald-500/40"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

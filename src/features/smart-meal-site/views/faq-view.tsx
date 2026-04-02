"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SectionHeading } from "@/components/site/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqView() {
  const t = useTranslations("common");
  const locale = useLocale();

  const faqs = [
    {
      question:
        locale === "zh"
          ? "如何保证餐品的新鲜度？"
          : "How do you ensure food freshness?",
      answer:
        locale === "zh"
          ? "我们的每一台智能终端都配备了工业级冷藏系统，全程保持 0-4℃ 恒温。所有餐品由中央厨房每日凌晨新鲜制作，并通过冷链物流在早晨6点前完成补货。每份餐品都有唯一的电子标签，一旦超过保质期，系统将自动下架并锁定格口。"
          : "Each smart terminal is equipped with an industrial-grade refrigeration system, maintaining a constant 0-4°C. All meals are freshly prepared daily in our central kitchen and restocked before 6 AM via cold chain logistics. Each item has a unique electronic tag; if it expires, the system automatically removes it and locks the compartment.",
    },
    {
      question:
        locale === "zh"
          ? "餐品是如何加热的？会影响口感吗？"
          : "How is the food heated? Does it affect the taste?",
      answer:
        locale === "zh"
          ? "我们采用了专利的“微波矩阵”加热技术。不同于家用微波炉，我们的设备能够根据餐品种类自动调整频率和功率，实现 360° 均匀加热。这种技术能在 60 秒内迅速将餐品芯部加热至 75℃ 以上，最大限度保留食材的水分和风味，口感还原度达到 95% 以上。"
          : "We use patented 'Microwave Matrix' heating technology. Unlike home microwaves, our devices automatically adjust frequency and power based on the food type, achieving 360° uniform heating. This tech quickly heats the core to 75°C+ in 60 seconds, preserving moisture and flavor, restoring taste to 95%+ of its original state.",
    },
    {
      question:
        locale === "zh"
          ? "如果支付后格口没开怎么办？"
          : "What if the door doesn't open after payment?",
      answer:
        locale === "zh"
          ? "请不要担心。格口配有感应防夹与状态反馈系统。如果发生机械故障导致格口未开启，您可以直接在扫码页面的“订单历史”中点击“反馈/退款”，系统核实后将在 1-3 个工作日内原路退回款项。您也可以直接拨打 400 客服热线或扫描机身的专属客服二维码。"
          : "Don't worry. The doors have anti-pinch sensors and status feedback. If a mechanical failure occurs, you can click 'Feedback/Refund' in your order history on the scan page. Refunds are processed within 1-3 business days. You can also call our 400 hotline or scan the customer service QR code on the machine.",
    },
    {
      question:
        locale === "zh"
          ? "支持哪些支付方式？"
          : "Which payment methods are supported?",
      answer:
        locale === "zh"
          ? "我们全面支持微信支付、支付宝支付。此外，企业合作园区用户还可以绑定员工卡享受余额支付与专属补贴。"
          : "We fully support WeChat Pay and Alipay. Additionally, corporate campus users can bind employee cards for balance payments and exclusive subsidies.",
    },
  ];

  return (
    <div className="pb-24 pt-12">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto mb-20 text-center">
          <SectionHeading
            eyebrow={locale === "zh" ? "帮助与支持" : "Help & Support"}
            title={t("support")}
            description={t("supportNote")}
            className="items-center"
          />
        </div>

        <div className="max-w-3xl mx-auto space-y-12">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="border border-border/60 rounded-3xl px-6 bg-background/50 backdrop-blur-sm shadow-sm"
              >
                <AccordionTrigger className="text-left py-6 hover:no-underline hover:text-emerald-500 transition-colors">
                  <span className="text-lg font-bold pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-muted-foreground leading-relaxed text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Contact Support */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
            <div className="p-8 rounded-[2.5rem] bg-emerald-500/5 border border-emerald-500/20 flex flex-col items-center text-center group hover:bg-emerald-500/10 transition-all">
              <div className="h-16 w-16 rounded-3xl bg-emerald-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                <MessageCircle size={32} />
              </div>
              <h4 className="text-xl font-bold mb-2">{t("supportChannel")}</h4>
              <p className="text-sm text-muted-foreground mb-6">
                {t("avgResponse")}
              </p>
              <button
                type="button"
                className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-md"
              >
                {locale === "zh" ? "立即咨询" : "Chat Now"}
              </button>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-sky-500/5 border border-sky-500/20 flex flex-col items-center text-center group hover:bg-sky-500/10 transition-all">
              <div className="h-16 w-16 rounded-3xl bg-sky-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-sky-500/20 group-hover:scale-110 transition-transform">
                <Phone size={32} />
              </div>
              <h4 className="text-xl font-bold mb-2">
                {locale === "zh" ? "拨打服务热线" : "Call Support Line"}
              </h4>
              <p className="text-sm text-muted-foreground mb-6">400-888-9999</p>
              <button
                type="button"
                className="bg-sky-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-sky-500 transition-all shadow-md"
              >
                {locale === "zh" ? "立即拨打" : "Call Now"}
              </button>
            </div>
          </div>

          <div className="text-center pt-8">
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              <Mail size={16} />
              {locale === "zh" ? "简历投递或商务合作：" : "Business/Jobs:"}{" "}
              support@smartvending.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

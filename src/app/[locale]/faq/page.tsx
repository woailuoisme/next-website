import { FaqView } from "@\/features\/smart-meal-site/views/faq-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | 智能自动售餐机官网",
  description: "关于菜单、语言、主题、营业信息和品牌故事的常见问题。",
};

export default function FaqPage() {
  return <FaqView />;
}

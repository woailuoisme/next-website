import { StoryView } from "@\/features\/smart-meal-site/views/story-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "品牌故事",
  description: "查看门店故事、营业时间、位置和服务风格。",
};

export default function StoryPage() {
  return <StoryView />;
}

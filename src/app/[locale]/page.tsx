import { HomeView } from "@\/features\/smart-meal-site/views/home-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "首页",
  description: "菜单发现、品牌表达和中英双语浏览入口。",
};

export default function Home() {
  return <HomeView />;
}

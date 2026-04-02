import type { Metadata } from "next";

import { HomeView } from "@/features/smart-vending/views/home-view";

export const metadata: Metadata = {
  title: "首页",
  description: "菜单发现、品牌表达和中英双语浏览入口。",
};

export default function Home() {
  return <HomeView />;
}

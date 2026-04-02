import type { Metadata } from "next";

import { MenuView } from "@/features/smart-vending/views/menu-view";

export const metadata: Metadata = {
  title: "菜单",
  description: "按分类、推荐和可售状态浏览餐品。",
};

export default function MenuPage() {
  return <MenuView />;
}

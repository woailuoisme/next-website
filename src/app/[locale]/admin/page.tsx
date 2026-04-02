import { AdminView } from "@\/features\/smart-meal-site/views/admin-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "运营台",
  description: "演示菜单与品牌内容的运营维护工作台。",
};

export default function AdminPage() {
  return <AdminView />;
}

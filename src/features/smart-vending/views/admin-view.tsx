"use client";

import {
  AlertCircle,
  Edit3,
  Eye,
  History,
  LayoutDashboard,
  Package,
  Plus,
  RefreshCw,
  Save,
  Settings,
  Trash2,
} from "lucide-react";
import { useLocale } from "next-intl";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useVendingStore } from "../store/use-vending-store";
import type { MenuItem } from "../types";

export function AdminView() {
  const locale = useLocale();
  const { contentOverrides, resetContent } = useVendingStore();
  const { menu, brand } = contentOverrides;

  return (
    <div className="pb-24 pt-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            eyebrow={locale === "zh" ? "核心管理" : "Admin Panel"}
            title={
              locale === "zh" ? "终端内容管理系统" : "Terminal Content CMS"
            }
            description={
              locale === "zh"
                ? "实时管理所有在线智能终端的菜单供应、品牌展示与库存状态。"
                : "Manage real-time menu supply, brand branding, and inventory status."
            }
          />
          <div className="flex gap-4">
            <Button
              variant="outline"
              className="rounded-full h-12 px-6"
              onClick={resetContent}
              type="button"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              {locale === "zh" ? "重置为默认值" : "Reset Overrides"}
            </Button>
            <Button
              className="rounded-full h-12 px-6 bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-500/20"
              type="button"
            >
              <Save className="mr-2 h-4 w-4" />
              {locale === "zh" ? "保存所有变更" : "Save All Changes"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1 space-y-2">
            {[
              {
                icon: <LayoutDashboard className="h-5 w-5" />,
                label: locale === "zh" ? "概览" : "Overview",
                active: true,
              },
              {
                icon: <Package className="h-5 w-5" />,
                label: locale === "zh" ? "菜单编辑" : "Menu Editor",
              },
              {
                icon: <Settings className="h-5 w-5" />,
                label: locale === "zh" ? "品牌配置" : "Brand Settings",
              },
              {
                icon: <History className="h-5 w-5" />,
                label: locale === "zh" ? "操作日志" : "Activity Log",
              },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                className={cn(
                  "flex items-center gap-4 w-full p-4 rounded-2xl text-left transition-all",
                  item.active
                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 font-bold"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}

            <div className="mt-12 p-6 rounded-3xl bg-amber-500/5 border border-amber-500/20">
              <div className="flex items-start gap-4 mb-4">
                <AlertCircle className="h-5 w-5 text-amber-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-amber-900 dark:text-amber-400">
                    {locale === "zh" ? "库存预警" : "Stock Alert"}
                  </h4>
                  <p className="text-sm text-amber-700/60 dark:text-amber-400/60">
                    {locale === "zh"
                      ? "共有 3 款餐品库存低于 5 件，请联系物流补货。"
                      : "3 items are below 5 units. Contact logistics."}
                  </p>
                </div>
              </div>
              <Button
                variant="link"
                className="p-0 h-auto text-amber-700 font-bold underline"
              >
                {locale === "zh" ? "查看库存列表" : "View Inventory"}
              </Button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <Card className="rounded-3xl border-border/40 shadow-sm overflow-hidden border">
                <CardHeader className="pb-2">
                  <CardDescription>
                    {locale === "zh" ? "今日营业额" : "Today Revenue"}
                  </CardDescription>
                  <CardTitle className="text-3xl font-black">
                    ¥12,480.00
                  </CardTitle>
                </CardHeader>
                <div className="h-1 bg-emerald-500 w-[65%]" />
              </Card>
              <Card className="rounded-3xl border-border/40 shadow-sm overflow-hidden border">
                <CardHeader className="pb-2">
                  <CardDescription>
                    {locale === "zh" ? "在线终端" : "Terminals Online"}
                  </CardDescription>
                  <CardTitle className="text-3xl font-black">524</CardTitle>
                </CardHeader>
                <div className="h-1 bg-sky-500 w-[98%]" />
              </Card>
              <Card className="rounded-3xl border-border/40 shadow-sm overflow-hidden border">
                <CardHeader className="pb-2">
                  <CardDescription>
                    {locale === "zh" ? "餐品动销率" : "Sales Rate"}
                  </CardDescription>
                  <CardTitle className="text-3xl font-black">84.5%</CardTitle>
                </CardHeader>
                <div className="h-1 bg-indigo-500 w-[84%]" />
              </Card>
            </div>

            {/* Menu List Table-like UI */}
            <Card className="rounded-[2.5rem] border-border/40 shadow-sm border overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-border/40 bg-muted/20">
                <div>
                  <CardTitle className="text-xl font-bold">
                    {locale === "zh" ? "当前菜单" : "Current Menu"}
                  </CardTitle>
                  <CardDescription>
                    {locale === "zh"
                      ? `共有 ${menu.length} 款餐品在线售卖`
                      : `${menu.length} items currently live`}
                  </CardDescription>
                </div>
                <Button className="rounded-xl h-11 bg-zinc-900 hover:bg-zinc-800 transition-all font-bold">
                  <Plus size={18} className="mr-2" />
                  {locale === "zh" ? "添加新餐品" : "Add New Item"}
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border/40">
                  {menu.map((item: MenuItem) => (
                    <div
                      key={item.id}
                      className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6 hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-center gap-6 w-full sm:w-auto">
                        <div className="h-16 w-16 rounded-2xl bg-muted border border-border/40 flex items-center justify-center shrink-0">
                          <Package className="text-muted-foreground/40 h-8 w-8" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold flex items-center gap-3">
                            {item.name[locale as "zh" | "en"]}
                            {item.featured && (
                              <Badge className="bg-amber-500/10 text-amber-600 border-none rounded-full h-5 text-[10px] font-black">
                                HOT
                              </Badge>
                            )}
                          </h4>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {item.description[locale as "zh" | "en"]}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-8 w-full sm:w-auto justify-between">
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground uppercase tracking-widest font-bold mb-1">
                            {locale === "zh" ? "定价" : "Price"}
                          </div>
                          <div className="text-xl font-black">
                            ¥{item.price}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground uppercase tracking-widest font-bold mb-1">
                            {locale === "zh" ? "库存" : "Stock"}
                          </div>
                          <Badge
                            variant={item.stock < 5 ? "destructive" : "outline"}
                            className="rounded-full px-3"
                          >
                            {item.stock}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            className="h-11 w-11 rounded-xl border border-border/60 flex items-center justify-center hover:bg-muted/50 transition-all"
                          >
                            <Edit3
                              size={18}
                              className="text-muted-foreground"
                            />
                          </button>
                          <button
                            type="button"
                            className="h-11 w-11 rounded-xl border border-border/60 flex items-center justify-center hover:bg-red-500/10 hover:border-red-500/40 text-red-500 transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Brand Info Card */}
            <Card className="rounded-[2.5rem] border-border/40 shadow-sm border overflow-hidden p-8 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-8">
                <div className="h-24 w-24 rounded-[2rem] bg-emerald-600 flex items-center justify-center text-white shadow-xl shadow-emerald-500/20 text-3xl font-black select-none">
                  SV
                </div>
                <div>
                  <h3 className="text-2xl font-black mb-2">
                    {brand.headline[locale as "zh" | "en"]}
                  </h3>
                  <p className="text-muted-foreground line-clamp-2 max-w-xl">
                    {brand.story[locale as "zh" | "en"]}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                className="h-14 px-8 rounded-2xl font-bold group"
              >
                <Eye size={20} className="mr-3" />
                {locale === "zh" ? "预览品牌页" : "Preview Brand"}
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

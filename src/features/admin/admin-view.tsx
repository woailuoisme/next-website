"use client";

import {
  Bell,
  ChevronRight,
  ClipboardList,
  Gift,
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  Settings,
  ShieldCheck,
  Smartphone,
  Star,
  Wallet,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale } from "next-intl";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_USER = {
  name: { zh: "林晓璟", en: "Alex Lin" },
  phone: "138 **** 8888",
  memberSince: { zh: "2023年3月加入", en: "Since Mar 2023" },
  tier: { zh: "黄金会员", en: "Gold" },
  avatar: "林",
  balance: 236.5,
  points: 1480,
  orders: 47,
};

const ORDERS = [
  {
    id: "ORD-20240402",
    name: { zh: "香煎鸡腿套餐", en: "Pan-Fried Chicken" },
    price: 32,
    status: { zh: "已完成", en: "Done" },
    date: "04/02",
    ok: true,
  },
  {
    id: "ORD-20240401",
    name: { zh: "清炒时蔬套餐", en: "Stir-Fry Veggie" },
    price: 22,
    status: { zh: "已完成", en: "Done" },
    date: "04/01",
    ok: true,
  },
  {
    id: "ORD-20240329",
    name: { zh: "红烧肉饭", en: "Braised Pork Rice" },
    price: 28,
    status: { zh: "退款中", en: "Refunding" },
    date: "03/29",
    ok: false,
  },
  {
    id: "ORD-20240325",
    name: { zh: "番茄牛肉面", en: "Tomato Beef Noodles" },
    price: 26,
    status: { zh: "已完成", en: "Done" },
    date: "03/25",
    ok: true,
  },
];

const QUICK = [
  {
    icon: <Wallet className="h-4 w-4" />,
    label: { zh: "充值", en: "Top Up" },
    color: "emerald",
  },
  {
    icon: <Gift className="h-4 w-4" />,
    label: { zh: "优惠券", en: "Coupons" },
    color: "sky",
  },
  {
    icon: <Heart className="h-4 w-4" />,
    label: { zh: "收藏", en: "Favorites" },
    color: "rose",
  },
  {
    icon: <MapPin className="h-4 w-4" />,
    label: { zh: "附近", en: "Near Me" },
    color: "indigo",
  },
];

const SETTINGS = [
  {
    icon: <Bell className="h-4 w-4" />,
    label: { zh: "消息通知", en: "Notifications" },
    sub: { zh: "推送与邮件", en: "Push & email" },
  },
  {
    icon: <Smartphone className="h-4 w-4" />,
    label: { zh: "设备管理", en: "Devices" },
    sub: { zh: "已登录设备", en: "Active devices" },
  },
  {
    icon: <ShieldCheck className="h-4 w-4" />,
    label: { zh: "隐私安全", en: "Privacy" },
    sub: { zh: "密码与验证", en: "Password & 2FA" },
  },
  {
    icon: <Settings className="h-4 w-4" />,
    label: { zh: "账户设置", en: "Account" },
    sub: { zh: "个人资料", en: "Profile & prefs" },
  },
];

// ─── Types & Tab Config ───────────────────────────────────────────────────────

type TabKey = "overview" | "orders" | "wallet" | "settings";
type Locale = "zh" | "en";

const TABS: {
  key: TabKey;
  icon: React.ReactNode;
  label: { zh: string; en: string };
}[] = [
  {
    key: "overview",
    icon: <LayoutDashboard className="h-4 w-4" />,
    label: { zh: "概览", en: "Overview" },
  },
  {
    key: "orders",
    icon: <ClipboardList className="h-4 w-4" />,
    label: { zh: "订单", en: "Orders" },
  },
  {
    key: "wallet",
    icon: <Wallet className="h-4 w-4" />,
    label: { zh: "钱包", en: "Wallet" },
  },
  {
    key: "settings",
    icon: <Settings className="h-4 w-4" />,
    label: { zh: "设置", en: "Settings" },
  },
];

// ─── Shared sub-components ────────────────────────────────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function OrderRow({
  order,
  locale,
  border,
}: {
  order: (typeof ORDERS)[0];
  locale: Locale;
  border: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-3.5 hover:bg-muted/30 cursor-pointer group transition-colors",
        border && "border-b border-border/40",
      )}
    >
      <div className="h-9 w-9 rounded-xl bg-muted flex items-center justify-center shrink-0">
        <ClipboardList className="h-4 w-4 text-muted-foreground/40" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm truncate">{order.name[locale]}</p>
        <p className="text-xs text-muted-foreground">
          {order.id} · {order.date}
        </p>
      </div>
      <div className="text-right shrink-0">
        <p className="font-bold text-sm">¥{order.price}</p>
        <Badge
          className={cn(
            "rounded-full text-[10px] font-bold border-none mt-0.5",
            order.ok
              ? "bg-emerald-500/10 text-emerald-600"
              : "bg-amber-500/10 text-amber-600",
          )}
        >
          {order.status[locale]}
        </Badge>
      </div>
      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/25 group-hover:text-muted-foreground shrink-0 transition-colors" />
    </div>
  );
}

// ─── Tab Panels ───────────────────────────────────────────────────────────────

function OverviewPanel({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div>
        <SectionTitle>{locale === "zh" ? "账户概况" : "Summary"}</SectionTitle>
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              label: { zh: "余额", en: "Balance" },
              value: `¥${MOCK_USER.balance.toFixed(2)}`,
              color: "text-emerald-600",
              bg: "bg-emerald-500/8",
            },
            {
              label: { zh: "积分", en: "Points" },
              value: MOCK_USER.points.toLocaleString(),
              color: "text-sky-600",
              bg: "bg-sky-500/8",
            },
            {
              label: { zh: "订单", en: "Orders" },
              value: MOCK_USER.orders,
              color: "text-indigo-600",
              bg: "bg-indigo-500/8",
            },
          ].map((s) => (
            <div
              key={s.label.zh}
              className={cn(
                "rounded-2xl p-4 text-center border border-border/40",
                s.bg,
              )}
            >
              <p className={cn("text-xl font-black mb-0.5", s.color)}>
                {s.value}
              </p>
              <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-wider">
                {s.label[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <SectionTitle>
          {locale === "zh" ? "快捷功能" : "Quick Actions"}
        </SectionTitle>
        <div className="grid grid-cols-4 gap-2">
          {QUICK.map((a) => (
            <button
              key={a.label.zh}
              type="button"
              className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-muted/40 hover:bg-muted/70 border border-border/40 transition-all active:scale-95 group"
            >
              <div
                className={cn(
                  "h-9 w-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
                  a.color === "emerald" && "bg-emerald-500/10 text-emerald-600",
                  a.color === "sky" && "bg-sky-500/10 text-sky-600",
                  a.color === "rose" && "bg-rose-500/10 text-rose-600",
                  a.color === "indigo" && "bg-indigo-500/10 text-indigo-600",
                )}
              >
                {a.icon}
              </div>
              <span className="text-[11px] font-bold text-center leading-tight">
                {a.label[locale]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent orders */}
      <div>
        <SectionTitle>
          {locale === "zh" ? "近期订单" : "Recent Orders"}
        </SectionTitle>
        <Card className="rounded-2xl border-border/40 overflow-hidden">
          <CardContent className="p-0">
            {ORDERS.slice(0, 3).map((o, i) => (
              <OrderRow key={o.id} order={o} locale={locale} border={i < 2} />
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function OrdersPanel({ locale }: { locale: Locale }) {
  return (
    <div>
      <SectionTitle>{locale === "zh" ? "全部订单" : "All Orders"}</SectionTitle>
      <Card className="rounded-2xl border-border/40 overflow-hidden">
        <CardContent className="p-0">
          {ORDERS.map((o, i) => (
            <OrderRow
              key={o.id}
              order={o}
              locale={locale}
              border={i < ORDERS.length - 1}
            />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function WalletPanel({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-5">
      {/* Balance */}
      <div className="relative rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-emerald-600 via-emerald-500 to-sky-500" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.1),transparent)]" />
        <div className="relative z-10 p-6 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-xs font-semibold mb-1">
              {locale === "zh" ? "账户余额" : "Balance"}
            </p>
            <p className="text-white text-3xl font-black">
              ¥{MOCK_USER.balance.toFixed(2)}
            </p>
          </div>
          <Button className="bg-white/20 hover:bg-white/30 text-white border border-white/30 rounded-xl font-bold text-sm px-5 backdrop-blur-sm h-9">
            {locale === "zh" ? "充值" : "Top Up"}
          </Button>
        </div>
      </div>

      {/* Points */}
      <Card className="rounded-2xl border-border/40">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-sky-500/10 flex items-center justify-center shrink-0">
            <Star className="h-5 w-5 text-sky-500 fill-sky-500" />
          </div>
          <div className="flex-1">
            <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
              {locale === "zh" ? "我的积分" : "Points"}
            </p>
            <p className="text-2xl font-black text-sky-600 mt-0.5">
              {MOCK_USER.points.toLocaleString()}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Coupons */}
      <div>
        <SectionTitle>{locale === "zh" ? "优惠券" : "Coupons"}</SectionTitle>
        <div className="space-y-2">
          {[
            {
              name: { zh: "满30减5", en: "¥5 off ¥30+" },
              exp: "2024/05/01",
              color: "emerald",
            },
            {
              name: { zh: "免费饮品", en: "Free Drink" },
              exp: "2024/04/15",
              color: "sky",
            },
          ].map((c) => (
            <div
              key={c.name.zh}
              className="flex items-center gap-3 p-3.5 rounded-2xl border border-border/40 bg-muted/30"
            >
              <div
                className={cn(
                  "h-9 w-9 rounded-xl flex items-center justify-center shrink-0",
                  c.color === "emerald" ? "bg-emerald-500/10" : "bg-sky-500/10",
                )}
              >
                <Gift
                  className={cn(
                    "h-4 w-4",
                    c.color === "emerald" ? "text-emerald-600" : "text-sky-600",
                  )}
                />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{c.name[locale]}</p>
                <p className="text-xs text-muted-foreground">
                  {locale === "zh" ? "至" : "Exp."} {c.exp}
                </p>
              </div>
              <Badge className="rounded-full text-[10px] font-bold border-none bg-emerald-500/10 text-emerald-600">
                {locale === "zh" ? "可用" : "Valid"}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsPanel({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-5">
      <div>
        <SectionTitle>{locale === "zh" ? "账户设置" : "Account"}</SectionTitle>
        <Card className="rounded-2xl border-border/40 overflow-hidden">
          <CardContent className="p-0">
            {SETTINGS.map((item, i) => (
              <button
                key={item.label.zh}
                type="button"
                className={cn(
                  "flex items-center gap-3 px-4 py-4 w-full hover:bg-muted/30 transition-colors group text-left",
                  i < SETTINGS.length - 1 && "border-b border-border/40",
                )}
              >
                <div className="h-9 w-9 rounded-xl bg-muted/60 flex items-center justify-center text-muted-foreground group-hover:text-foreground transition-colors shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{item.label[locale]}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.sub[locale]}
                  </p>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/25 group-hover:text-muted-foreground transition-colors" />
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      <button
        type="button"
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border border-red-500/20 text-red-500 hover:bg-red-500/5 transition-all font-bold text-sm"
      >
        <LogOut className="h-4 w-4" />
        {locale === "zh" ? "退出登录" : "Sign Out"}
      </button>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function AdminView() {
  const locale = useLocale() as Locale;
  const [active, setActive] = useState<TabKey>("overview");

  const panels: Record<TabKey, React.ReactNode> = {
    overview: <OverviewPanel locale={locale} />,
    orders: <OrdersPanel locale={locale} />,
    wallet: <WalletPanel locale={locale} />,
    settings: <SettingsPanel locale={locale} />,
  };

  return (
    <div className="py-6">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex flex-col lg:flex-row gap-5 lg:items-start">
          {/* ── Sidebar ── */}
          <motion.aside
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:w-56 shrink-0"
          >
            {/* Compact profile card */}
            <div className="relative rounded-2xl overflow-hidden mb-3">
              <div className="absolute inset-0 bg-linear-to-br from-emerald-600 via-emerald-500 to-sky-500" />
              <div className="relative z-10 p-4 flex items-center gap-3">
                <div className="relative shrink-0">
                  <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white text-lg font-black select-none">
                    {MOCK_USER.avatar}
                  </div>
                  <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-amber-400 border-2 border-white flex items-center justify-center">
                    <Star className="h-2.5 w-2.5 text-white fill-white" />
                  </div>
                </div>
                <div className="text-white min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-black text-sm">
                      {MOCK_USER.name[locale]}
                    </span>
                    <Badge className="bg-amber-400/25 text-amber-100 border-amber-400/30 text-[9px] font-bold rounded-full px-1.5 py-0">
                      {MOCK_USER.tier[locale]}
                    </Badge>
                  </div>
                  <p className="text-white/55 text-[11px] mt-0.5 truncate">
                    {MOCK_USER.memberSince[locale]}
                  </p>
                </div>
              </div>
            </div>

            {/* Tab nav */}
            <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible scrollbar-none pb-1 lg:pb-0">
              {TABS.map((tab) => {
                const isActive = active === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActive(tab.key)}
                    className={cn(
                      "flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all whitespace-nowrap shrink-0 lg:shrink lg:w-full",
                      isActive
                        ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                    )}
                  >
                    {tab.icon}
                    <span>{tab.label[locale]}</span>
                  </button>
                );
              })}
            </nav>
          </motion.aside>

          {/* ── Content ── */}
          <motion.main
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="flex-1 min-w-0"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {panels[active]}
              </motion.div>
            </AnimatePresence>
          </motion.main>
        </div>
      </div>
    </div>
  );
}

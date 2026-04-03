# Smart Meal — 智慧餐饮冷藏售卖机官方网站

<!-- README-I18N:START -->

**汉语** | [English](./README.en.md)

<!-- README-I18N:END -->

基于 Next.js 16 (App Router)、React 19 和 Tailwind CSS v4 构建的高性能、极简视觉风格展示网站。集成智能指令菜单、全流程国际化支持及现代动画交互。

## 🚀 核心特性

- **动态指令菜单 (Command Palette)**：使用 `cmdk` 实现的全局搜索，支持页面快速跳转、主题切换及餐品实时搜索。
- **全栈国际化 (i18n)**：基于 `next-intl` v4 实现的双语（中/英）路由与内容翻译方案。
- **极致力美交互 (UI/UX)**：
  - 使用 **Lenis** 实现平滑滚动效果。
  - 基于 **Framer Motion (motion/react)** 的微交互与平滑动画。
  - 采用最新的 **Tailwind CSS v4** 直连设计系统。
  - **react-wrap-balancer** 优化大标题排版。
- **高效状态管理**：使用 **Zustand** 管理全局 UI 状态，**TanStack Query** 处理服务端状态。

## 🛠️ 技术栈

- **框架**：Next.js 16.2.2 (App Router)
- **运行时**：React 19.2.4
- **编程语言**：TypeScript 6
- **样式方案**：Tailwind CSS v4 + shadcn/ui
- **图标库**：Lucide React
- **国际化**：next-intl v4
- **工具链**：Biome (Lint & Format), pnpm
- **部署平台**：Cloudflare Pages (@opennextjs/cloudflare)

## 📂 项目结构

```text
src/
├── app/                  # 接口路由与服务端组件
├── components/           # 共享 UI 组件 (site 布局类, ui 基础类)
├── features/             # 领域驱动的功能模块 (home, menu, auth 等)
├── shared/               # 全局业务逻辑、状态仓库与静态内容
├── i18n/                 # next-intl 配置与路由增强
└── lib/                  # 核心工具函数与样式常量
```

## 🛠️ 快速上手

### 环境准备

- 确保安装了 Node.js 和 **pnpm**。

### 安装依赖

```bash
pnpm install
```

### 开发环境运行

```bash
pnpm dev
```

### 代码检查与构建

```bash
# Biome 代码检查与格式化
pnpm lint

# 生产环境构建
pnpm build
```

## 🌐 国际化管理

翻译文件位于根目录的 `messages/` 文件夹：
- `zh.json` — 简体中文
- `en.json` — 英文

**开发规范**：严禁硬编码文案，请务必使用 `useTranslations` 钩子或引用 `@/shared/content/i18n`，详情参考 `AGENTS.md`。

## ☁️ 部署说明

本项目已针对 **Cloudflare Pages** 深度优化，支持 OpenNext 部署模式：

```bash
# 部署至 Cloudflare
npx wrangler pages deploy .open-next/assets
```

---

*关于更详细的开发约定与 AI 辅助指令，请查阅 [AGENTS.md](./AGENTS.md)。*

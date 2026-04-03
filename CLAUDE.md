# 项目开发规范

## 技术栈

### 核心框架

- **Next.js** 16.2.2（App Router）
- **React** 19.2.4
- **TypeScript** 6

### UI 与样式

- **Tailwind CSS** v4 + `tw-animate-css`
- **shadcn/ui**（基于 `radix-ui` v1）+ `class-variance-authority`
- **lucide-react** v1 — 图标库
- **motion** v12 — 动画（Framer Motion）
- **lenis** v1 — 平滑滚动
- **react-wrap-balancer** — 标题排版优化

### 数据与状态

- **Zustand** v5 — 全局状态管理
- **TanStack Query** v5 — 服务端状态/数据请求
- **Axios** v1 — HTTP 客户端
- **react-hook-form** v7 + **@hookform/resolvers** + **zod** v4 — 表单与校验

### 国际化

- **next-intl** v4 — i18n 路由与翻译

### 工具库

- **dayjs** v1 — 日期处理
- **sonner** v2 — Toast 通知
- **tailwind-merge** + **clsx** — 样式合并

### 工具链与部署

- **Biome** 2.4.x — 代码检查与格式化（替代 ESLint + Prettier）
- **pnpm** — 包管理
- **Wrangler** v4 — Cloudflare Workers CLI
- **@opennextjs/cloudflare** — 部署适配器（OpenNext + Cloudflare Pages）

## 目录结构

```text
src/
├── app/                  # Next.js App Router 路由层，仅放路由与元数据
│   └── [locale]/         # i18n 国际化路由段
├── components/           # 全局共享 UI 组件
│   ├── site/             # 布局类组件（Header、Footer、Shell 等）
│   └── ui/               # shadcn/ui 基础组件
├── features/             # 按页面/领域划分的业务模块，每个子目录对应一个路由或业务域
│   ├── <page>/           # 某一页面或功能域（如 home、menu、admin 等）
│   └── ...               # 根据业务需要继续扩展
├── shared/               # 全局共享业务逻辑（与 UI 无关）
│   ├── content/          # 静态内容数据（data.ts、i18n.ts）
│   ├── store/            # Zustand 全局状态
│   └── types/            # 全项目通用类型定义
├── i18n/                 # next-intl 路由配置
└── lib/                  # 纯工具函数（cn 等）
```

**每个 feature 模块的内部结构：**

```text
features/<page>/
├── <page>-view.tsx       # 页面级视图组件（由 app/ 层引用）
├── components/           # 本模块专属组件
├── hooks/                # 本模块专属 hooks
└── lib/                  # 本模块专属工具/数据
```

## 代码规范

- **默认使用 Server Component**，仅在需要交互/状态时才加 `"use client"`。
- **所有 import 必须使用路径别名 `@/`**，禁止使用相对路径（`../`）。
- 样式合并使用 `cn`（来自 `@/lib/utils`）。
- 优先复用 shadcn/ui 和 Radix 现有模式，避免重复造轮子。
- 使用语义化 HTML，确保可访问性。
- 保持 `src/app/layout.tsx`、`src/app/globals.css` 和 `metadata` 的一致性。
- **i18n**：双语文案不要写死在组件内，应优先走 `next-intl` 的 `useTranslations` 或 `@/shared/content/i18n`。

## 工具链

- 包管理：`pnpm`
- 代码检查：`pnpm lint`（Biome）
- 代码格式化：`pnpm format`（Biome）
- 缩进：2 个空格

## 开发流程

- 修改路由、布局、元数据、缓存、Route Handler 或样式规范前，先查阅 `node_modules/next/dist/docs/01-app/` 中对应文档。
- 以项目本地文档为准，优先于训练记忆。
- 保持与现有代码风格一致，避免过度抽象。

### 技能调用指引 (Skills)

#### 核心开发 (Core Development)

| 场景 | 调用技能 |
| --- | --- |
| App Router、Server Actions、路由、缓存、部署 | `vercel:nextjs` |
| React 组件、Hooks、性能、可访问性 | `vercel:react-best-practices` |
| 代码分析、重构与模式匹配 | `ast-grep` |

#### UI 与设计 (UI & Design)

| 场景 | 调用技能 |
| --- | --- |
| shadcn/ui 组件安装、升级、组合 | `shadcn` |
| UI/UX 设计与前端工程化 | `frontend-design` |
| 视觉设计、色彩理论、响应式优化 | `web-design-guidelines` |
| 主题定制、色彩系统与 Token 生成 | `theme-factory` |
| Tailwind CSS v4 配置与设计系统 | `tailwind-patterns` |

#### 运营与内容 (Content & Marketing)

| 场景 | 调用技能 |
| --- | --- |
| 营销文案、品牌语调、内容策略 | `copywriting` |
| 品牌识别、Logo 应用及视觉准则 | `brand-guidelines` |
| 文本润色、拼写检查与表达优化 | `copy-editing` |
| 落地页转化率优化 (CRO) | `page-cro` |
| 产品营销上下文与市场定位 | `product-marketing-context` |
| SEO 诊断与搜索引擎优化 | `seo-audit` |

> 修改上述领域的代码前，**必须先读取对应的 SKILL.md**，按照其文档、CLI 和验证流程执行。

## 注意事项

- 本文件是所有 AI Agent 的唯一指令来源，新增约定请同步更新到此文件。
- Biome 的 import 排序会自动在 `pnpm lint` 时修正，不要手动调整顺序。

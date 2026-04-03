# Smart Meal — Official Website for Refrigerated Bento Vending Machines

<!-- README-I18N:START -->

[汉语](./README.md) | **English**

<!-- README-I18N:END -->

A high-performance, minimalist showcase website built with Next.js 16 (App Router), React 19, and Tailwind CSS v4. Features a smart command menu, full internationalization support, and modern interactive animations.

## 🚀 Key Features

- **Dynamic Command Palette**: Global search powered by `cmdk`, supporting quick navigation, theme switching, and real-time product search.
- **Full-Stack Internationalization (i18n)**: Bilingual (CN/EN) routing and content translation based on `next-intl` v4.
- **Premium UI/UX Interaction**:
  - Smooth scrolling with **Lenis**.
  - Micro-interactions and fluid animations using **Framer Motion (motion/react)**.
  - Native design system integration with **Tailwind CSS v4**.
  - Optimized typography for headlines with **react-wrap-balancer**.
- **Efficient State Management**: Global UI state managed by **Zustand**, server-side state handled by **TanStack Query**.

## 🛠️ Tech Stack

- **Framework**: Next.js 16.2.2 (App Router)
- **Runtime**: React 19.2.4
- **Language**: TypeScript 6
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Icons**: Lucide React
- **Internationalization**: next-intl v4
- **Toolchain**: Biome (Lint & Format), pnpm
- **Deployment**: Cloudflare Pages (@opennextjs/cloudflare)

## 📂 Project Structure

```text
src/
├── app/                  # Route handlers & server components
├── components/           # Shared UI components (site layout, ui basics)
├── features/             # Domain-driven feature modules (home, menu, auth, etc.)
├── shared/               # Global business logic, stores, & static content
├── i18n/                 # next-intl config & routing enhancements
└── lib/                  # Core utilities & style constants
```

## 🛠️ Getting Started

### Prerequisites

- Ensure Node.js and **pnpm** are installed.

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

### Linting & Building

```bash
# Biome lint & format
pnpm lint

# Production build
pnpm build
```

## 🌐 Internationalization

Translation files are located in the root `messages/` directory:

- `zh.json` — Simplified Chinese
- `en.json` — English

**Development Standard**: Hardcoding text is strictly prohibited. Always use the `useTranslations` hook or reference `@/shared/content/i18n`. See `AGENTS.md` for details.

## ☁️ Deployment

This project is deeply optimized for **Cloudflare Pages** using the OpenNext deployment pattern:

```bash
# Deploy to Cloudflare
npx wrangler pages deploy .open-next/assets
```

---

*For detailed development conventions and AI assistant instructions, please refer to [AGENTS.md](./AGENTS.md).*

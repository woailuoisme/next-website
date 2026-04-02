# Implementation Plan: 智能自动售餐机官网

**Branch**: `001-smart-meal-site` | **Date**: 2026-04-02 | **Spec**: [spec.md](/Users/seaside/Projects/react/next-website/specs/001-smart-meal-site/spec.md)
**Input**: Feature specification from `/specs/001-smart-meal-site/spec.md`

## Summary

Build a product-level, display-only restaurant website in Next.js 16 App Router
with shadcn/ui, TanStack Query, Zustand, and Axios. The site centers on menu
discovery, bilingual Chinese/English presentation, light/dark themes, FAQ,
brand/story content, and a lightweight operator content surface, while keeping
the public experience semantic, fast, and mostly server-rendered.

## Technical Context

**Language/Version**: TypeScript 6 on Next.js 16.2.2 with React 19.2.4  
**Primary Dependencies**: Next.js App Router, shadcn/ui, TanStack Query, Zustand, Axios, Tailwind CSS v4, Hugeicons, Biome  
**Storage**: Structured content modules plus browser persistence for locale and theme in this phase; no production database is present in the repository yet  
**Testing**: `pnpm lint`, `pnpm format`, `pnpm build`, plus manual browser verification of responsive and localized routes  
**Target Platform**: Web application for desktop and mobile browsers  
**Project Type**: Web application  
**Performance Goals**: Keep primary routes server-rendered, minimize client boundaries, and preserve fast first load and navigation on mobile networks  
**Constraints**: Pure showcase scope only; no checkout, reservation, payment, or order-tracking flow; bilingual content must stay consistent; theme and locale must persist across navigation  
**Scale/Scope**: Small-to-medium marketing site with 3 public content areas (home, FAQ, menu/story sections) plus a lightweight operator/content surface

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Server Components remain the default; any `"use client"` boundary must be
  justified by actual browser-state or browser-API needs.
- Semantic HTML, keyboard navigation, focus states, and contrast are required
  for all public-facing UI and the FAQ disclosure pattern.
- Existing shadcn/ui primitives, `cn`, and `src/lib` helpers should be reused
  before introducing new abstractions.
- Route, layout, metadata, and theme changes must improve the browsing or
  information-finding experience, not add churn.
- `pnpm lint`, `pnpm format`, and `pnpm build` are part of the delivery gate
  for this UI-heavy feature.

## Project Structure

### Documentation (this feature)

```text
specs/001-smart-meal-site/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── contracts/
    └── routes-and-content.md
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── faq/
│   │   └── page.tsx
│   ├── menu/
│   │   └── page.tsx
│   ├── story/
│   │   └── page.tsx
│   └── admin/
│       └── page.tsx
├── components/
│   ├── ui/
│   ├── site/
│   └── shared/
└── lib/
    ├── content/
    ├── i18n/
    ├── store/
    ├── query/
    └── utils.ts

public/
└── assets/
```

**Structure Decision**: Keep a single Next.js application rooted in `src/app`
with shared UI in `src/components` and shared behavior/content utilities in
`src/lib`. Add route segments for public browsing and a separate operator route
for content management, while avoiding a second app or backend package in this
phase.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No constitution violations are required for this plan. The design stays within
the existing App Router structure, preserves semantic UI, and limits client
state to the language/theme and operator interaction boundaries that actually
need it.

## Phase 0: Research

### Research Goals

- Confirm the minimum client-side surface needed for language/theme persistence
  and interactive FAQ/menu filtering.
- Define how TanStack Query, Zustand, and Axios will divide responsibility in a
  content-heavy but display-only website.
- Decide how to model menu, FAQ, brand, and operator content without introducing
  a database dependency that does not exist in the repository yet.

### Decisions

- **Server-first rendering**: Keep the homepage, FAQ, menu overview, story, and
  metadata on the server by default. Use client components only for preference
  toggles, operator editing, and any filtering widgets that need browser state.
- **State split**: Use Zustand for durable UI preferences such as locale and
  theme, and TanStack Query for any asynchronous content reads or content cache
  normalization. Treat Axios as the fetch layer for future content endpoints or
  adapters so the data flow stays replaceable.
- **Content source**: Model public content as typed local data modules in this
  phase so the website remains functional without a backend. Keep the content
  access layer abstract so it can later point to a CMS or API without touching
  the public UI.
- **FAQ interaction**: Use semantic `<details>/<summary>` for accordion-like
  behavior to avoid extra client code and keep accessibility strong.

### Alternatives Considered

- **Client-heavy SPA shell**: Rejected because it adds unnecessary client
  weight for a content site and weakens the App Router benefit.
- **Immediate backend/database integration**: Rejected for this phase because
  the repository does not include a persistence stack and the user explicitly
  narrowed the scope to a display-only site.
- **Custom accordion component everywhere**: Rejected because semantic HTML is
  sufficient for FAQ disclosure and avoids needless state machinery.

## Phase 1: Design & Contracts

### Data Model

Create typed content models for menu items, categories, FAQ entries, brand copy,
operator actions, and browser preferences. These models should be stable enough
to support future CMS or API integration without changing public route
contracts.

### Contracts

Document route-level UI expectations for the public pages and the operator
surface, including bilingual text, theme switching, empty states, and
responsiveness. No external JSON API contract is required in this phase because
the site does not yet expose a network API.

### Agent Context Update

Update the repo agent context after design work so future agent sessions inherit
the current technology stack, route map, and content strategy.

## Delivery Plan

1. Create the content and state foundation: typed content modules, locale/theme
   store, and a shared app shell that keeps Server Components as the default.
2. Build the public browsing routes: homepage, FAQ, menu discovery, and story
   content with responsive cards, accessible disclosures, and bilingual copy.
3. Add the operator/content route with the same design language so staff can
   edit or review content without breaking the browsing flow.
4. Wire persistent locale and theme selection, then verify route metadata,
   mobile layout, keyboard access, and empty/error states.
5. Finish with lint, format, build, and browser verification before moving to
   task generation.

## Verification Plan

- `pnpm lint`
- `pnpm format`
- `pnpm build`
- Manual browser checks for `/`, `/faq`, and any new public route
- Responsive pass at mobile and desktop widths
- Keyboard-only pass for FAQ disclosure and navigation elements

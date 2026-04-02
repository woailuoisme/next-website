<!-- BEGIN:nextjs-agent-rules -->
# Project Instructions

## Stack
- Next.js 16.2.2 with App Router
- React 19.2.4
- TypeScript 6
- Tailwind CSS v4
- Biome for format and lint
- shadcn/ui with `radix-mira` styling and Hugeicons

## Repository Layout
- App code lives under `src/app`, not a root-level `app/` directory.
- Shared UI components live under `src/components`.
- Shared helpers live under `src/lib`.
- Static assets live under `public/`.
- Path alias `@/*` maps to `./src/*`.

## Workflow
- Before changing routes, layouts, metadata, caching, route handlers, or styling conventions, read the relevant guide in `node_modules/next/dist/docs/01-app/`.
- Prefer local Next.js docs over memory when they differ.
- Keep changes aligned with the existing codebase; avoid unnecessary abstractions.

## Code Rules
- Prefer Server Components by default; use `"use client"` only when needed.
- Keep `src/app/layout.tsx`, `src/app/globals.css`, and `metadata` consistent.
- Use `cn` from `src/lib/utils.ts` for class merging.
- Reuse existing shadcn/ui and Radix patterns before creating new primitives.
- Use semantic HTML and accessible interactive elements.

## Tooling
- Use `pnpm` for package management and scripts.
- Run `pnpm lint` for Biome checks.
- Run `pnpm format` for Biome formatting.
- Keep code formatted with 2-space indentation.

## Skills
- Next.js App Router, Server Components/Actions, layouts, metadata, route handlers, caching, proxy.ts, and deployment-adjacent code: use `vercel:nextjs`.
- TSX/component review, hooks, a11y, performance, and React patterns: use `vercel:react-best-practices`.
- shadcn/ui component discovery, installation, upgrades, registry work, and component composition: use `shadcn`.
- UI/UX and accessibility review: use `web-design-guidelines`.
- Use the matching `SKILL.md` before changing those areas; follow its docs, CLI, and validation flow.

## Notes
- `CLAUDE.md` points here, so keep this file as the single source of agent instructions for the repo.
- If you add new project conventions, update this file first so future agents inherit the same rules.
<!-- END:nextjs-agent-rules -->

@RTK.md

## Active Technologies
- TypeScript 6 on Next.js 16.2.2 with React 19.2.4
- Next.js App Router
- shadcn/ui
- TanStack Query
- Zustand
- Axios
- Tailwind CSS v4
- Hugeicons
- Biome

## Recent Changes
- 001-smart-meal-site: Added the pure showcase restaurant plan, FAQ route, bilingual theme-aware homepage, and planning docs.

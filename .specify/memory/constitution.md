<!--
Sync Impact Report
Version change: unversioned template → 1.0.0
Modified principles:
- Principle 1 → I. App Router First
- Principle 2 → II. Semantic and Accessible UI
- Principle 3 → III. Type-Safe Shared Primitives
- Principle 4 → IV. Performance by Default
- Principle 5 → V. Verify Before Merge
Added sections:
- Repository Standards
- Delivery Gates
Removed sections:
- None
Templates requiring updates:
- ✅ .specify/templates/plan-template.md
- ✅ .specify/templates/tasks-template.md
- ✅ README.md
- ⚠ .specify/templates/spec-template.md (reviewed; no structural change required)
- ⚠ .specify/templates/commands/ (not present in repository)
Follow-up TODOs:
- TODO(RATIFICATION_DATE): original adoption date is not recorded in the repo
-->

# Next Website Constitution

## Core Principles

### I. App Router First
All application code MUST live under `src/app` for routes, layouts, metadata, and
route handlers. Server Components are the default; add `"use client"` only when
browser APIs, local state, or event handlers require it. Shared utilities belong
in `src/lib`, and reusable UI belongs in `src/components`.

Rationale: keeping the app tree predictable limits client bundle growth and
matches Next.js App Router conventions.

### II. Semantic and Accessible UI
All user-facing elements MUST be built with semantic HTML first. Interactive
controls MUST be keyboard accessible, have an accessible name, visible focus
states, and sufficient contrast. Use ARIA only when semantic HTML cannot
express the interaction.

Rationale: accessibility is a product requirement, not a polish step, and it
improves usability, SEO, and maintainability.

### III. Type-Safe Shared Primitives
All new code MUST use TypeScript types for props, data, and interfaces; `any` is
allowed only with a documented interop boundary. Reuse existing shadcn/ui,
Radix, `cn`, and shared primitives before creating new abstractions. Styling
MUST prefer Tailwind v4 tokens and CSS variables over ad hoc values.

Rationale: consistent primitives reduce bugs and keep the design system coherent.

### IV. Performance by Default
Prefer the smallest possible client boundary, the lightest possible dependency
set, and the least expensive render path. New client-side state, data fetching,
images, caching, or metadata changes MUST have a measurable justification.
Avoid duplicate fetching, unnecessary renders, and unbounded client-only logic.

Rationale: Next.js performance depends on keeping most work on the server and
the browser payload lean.

### V. Verify Before Merge
Every change set MUST pass `pnpm lint` and `pnpm format` before completion.
Behavior changes MUST include automated tests or a documented reason a test is
not applicable. UI changes MUST be checked for responsive layout, accessibility
basics, and console errors; route or build-impacting changes MUST also pass
`pnpm build`.

Rationale: the repo is small enough that every regression is cheap to prevent
and expensive to discover later.

## Repository Standards

The repository structure is fixed: source code lives in `src/app`, `src/components`,
and `src/lib`; static assets live in `public/`; the `@/*` alias maps to `./src/*`.
Use `pnpm` for package management and scripts. Keep `src/app/layout.tsx`,
`src/app/globals.css`, and `metadata` aligned whenever layout or branding changes.

Before changing routes, layouts, metadata, caching, route handlers, or styling
conventions, read the local Next.js docs under `node_modules/next/dist/docs/01-app/`.
Prefer existing shadcn/ui and Radix patterns over new primitives unless the
new abstraction is clearly reusable and justified.

## Delivery Gates

Any implementation plan MUST include a Constitution Check that confirms:

- server/client boundaries are deliberate and minimized;
- semantic HTML and keyboard accessibility are preserved for UI work;
- shared primitives are reused before new abstractions are introduced;
- performance, metadata, and bundle impact are considered for route changes;
- `pnpm lint`, `pnpm format`, and `pnpm build` are planned where relevant.

Specs MUST define independently testable user stories and measurable success
criteria. Task lists MUST keep verification tasks close to the behavior they
cover and call out build, lint, format, and accessibility checks where relevant.

## Governance

This constitution supersedes other project guidance when there is a conflict.
Amendments require updating this file, any dependent templates, and any runtime
guidance documents that now disagree with it.

Versioning follows semantic rules: MAJOR for backward-incompatible governance or
principle changes, MINOR for new principles or materially expanded guidance, and
PATCH for clarifications or wording-only changes. Every plan and PR review MUST
verify constitution compliance, and any exception MUST be documented with a
reason and follow-up plan.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption
date is not recorded in the repo | **Last Amended**: 2026-04-02

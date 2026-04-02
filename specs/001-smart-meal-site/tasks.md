---
description: "Task list for 智能自动售餐机官网 feature implementation"
---

# Tasks: 智能自动售餐机官网

**Input**: Design documents from `/specs/001-smart-meal-site/`
**Prerequisites**: `plan.md` (required), `spec.md` (required for user stories), `research.md`, `data-model.md`, `contracts/`

**Organization**: Tasks are grouped by user story to keep each increment independently implementable and testable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel with other tasks that touch different files and do not depend on incomplete work
- **[Story]**: Required only for user story phases (`US1`, `US2`, `US3`, ...)
- Every task includes exact file paths in the description

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the feature-specific app shell, route structure, and shared folders that later phases will fill in.

- [X] T001 Update the baseline site metadata and global visual tokens for the restaurant experience in `src/app/layout.tsx` and `src/app/globals.css`
- [X] T002 [P] Create the shared feature folder structure for content, i18n, store, and site components in `src/lib/content/`, `src/lib/i18n/`, `src/lib/store/`, and `src/components/site/`
- [X] T003 [P] Add route entry files for the planned public and operator surfaces in `src/app/menu/page.tsx`, `src/app/story/page.tsx`, and `src/app/admin/page.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the shared content, state, and shell infrastructure that every user story depends on.

**Checkpoint**: No story work should start until this phase is complete.

- [X] T004 [P] Define shared localized content types and validation helpers for menu, FAQ, brand, and operator records in `src/lib/content/types.ts`
- [X] T005 [P] Model the local content datasets for menu items, categories, recommendations, FAQ entries, brand content, and operator actions in `src/lib/content/menu.ts`, `src/lib/content/faq.ts`, `src/lib/content/brand.ts`, and `src/lib/content/operator.ts`
- [X] T006 [P] Implement persistent locale and theme preferences with Zustand in `src/lib/store/preferences.ts`
- [X] T007 [P] Add locale-aware copy and formatting helpers for Chinese and English rendering in `src/lib/i18n/index.ts`
- [X] T008 Create the content access layer and TanStack Query/Axios adapters for future data reads in `src/lib/query/content.ts` and `src/lib/query/query-client.ts`
- [X] T009 Build the shared providers, navigation shell, and theme/locale wiring in `src/components/site/providers.tsx`, `src/components/site/site-shell.tsx`, and `src/app/layout.tsx`

---

## Phase 3: User Story 1 - Discover and Personalize Meals (Priority: P1) 🎯 MVP

**Goal**: Let visitors browse meals, switch language and theme, and review meal details and customization options without friction.

**Independent Test**: Open the site, switch between Chinese and English, toggle light and dark themes, browse the menu, search/filter items, and inspect meal details/customization without needing any other feature.

- [X] T010 [P] [US1] Build the bilingual home-page hero, featured recommendations, and discovery sections in `src/app/page.tsx`
- [X] T011 [P] [US1] Implement the menu browsing route with categories, search, featured items, and availability states in `src/app/menu/page.tsx`
- [X] T012 [P] [US1] Create reusable meal discovery components for cards, filter chips, search, and detail panels in `src/components/site/menu-card.tsx`, `src/components/site/menu-filters.tsx`, and `src/components/site/menu-detail.tsx`
- [X] T013 [US1] Wire the menu data selection, sorting, and locale-aware formatting from `src/lib/content/menu.ts` through `src/lib/query/content.ts` into the home and menu routes
- [X] T014 [US1] Connect the language and theme controls to the persisted preference store in `src/components/site/language-toggle.tsx` and `src/components/site/theme-toggle.tsx`

**Checkpoint**: User Story 1 should be fully usable on its own at this point.

---

## Phase 4: User Story 2 - Learn About the Restaurant (Priority: P2)

**Goal**: Let customers quickly understand hours, location, specialties, service style, and the restaurant story.

**Independent Test**: Open `/story` and `/faq`, find hours, location, highlights, and story content in both languages, and return to the homepage without losing context.

- [X] T015 [P] [US2] Build the story page with bilingual brand narrative, highlights, hours, and location in `src/app/story/page.tsx`
- [X] T016 [P] [US2] Rework the FAQ page into accessible `<details>/<summary>` disclosures with bilingual answers and a clear return path in `src/app/faq/page.tsx`
- [X] T017 [P] [US2] Create shared brand-story and FAQ presentation components in `src/components/site/brand-story.tsx` and `src/components/site/faq-list.tsx`
- [X] T018 [US2] Update public navigation and route metadata so `/`, `/menu`, `/story`, and `/faq` clearly point visitors to hours, location, and brand content in `src/app/layout.tsx` and the page files

**Checkpoint**: User Story 2 should add restaurant context without breaking the browsing flow from User Story 1.

---

## Phase 5: User Story 3 - Operate the Restaurant Content (Priority: P3)

**Goal**: Let restaurant staff manage menu, promotion, hours, location, and brand content so the public site stays accurate.

**Independent Test**: Open `/admin`, edit a menu item or brand field, save the change, and confirm the public pages reflect the updated content.

- [X] T019 [P] [US3] Build the operator dashboard shell and content summary panels in `src/app/admin/page.tsx`
- [X] T020 [P] [US3] Implement operator editing forms and validation for menu items, promotions, hours, location, and brand content in `src/components/site/operator-editor.tsx` and `src/components/site/operator-form.tsx`
- [X] T021 [US3] Add the operator action pipeline and local persistence for saved content changes in `src/lib/content/operator.ts` and `src/lib/store/operator-content.ts`
- [X] T022 [US3] Reflect operator overrides in the public content readers so menu, story, FAQ, and homepage content stay consistent after saves in `src/lib/query/content.ts` and the route files

**Checkpoint**: User Story 3 should be independently usable after the public browsing content is in place.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improve the experience across all routes and verify the feature meets delivery standards.

- [X] T023 [P] Tighten responsive layout, spacing, and visual hierarchy across `src/app/page.tsx`, `src/app/menu/page.tsx`, `src/app/story/page.tsx`, `src/app/faq/page.tsx`, and `src/app/admin/page.tsx`
- [X] T024 [P] Audit keyboard flow, empty states, loading states, error states, and contrast across `src/components/site/*` and `src/app/*`
- [X] T025 Run `pnpm lint`, `pnpm format`, and `pnpm build`, then fix any issues across the touched files before handoff
- [X] T026 Verify manual browser behavior for `/`, `/menu`, `/story`, `/faq`, and `/admin` at mobile and desktop widths, then record any follow-up gaps in `specs/001-smart-meal-site/quickstart.md` if needed

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: Can start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 and blocks all user stories
- **Phase 3 (US1)**: Depends on Phase 2
- **Phase 4 (US2)**: Depends on Phase 2 and can follow US1 or run in parallel after the foundation is ready
- **Phase 5 (US3)**: Depends on the public content foundation from Phases 2-4 and should be completed after the browsing experience is stable
- **Phase 6 (Polish)**: Depends on the desired user stories being complete

### User Story Order

1. **US1** delivers the MVP browsing and personalization flow.
2. **US2** adds the restaurant context and trust-building content.
3. **US3** adds the operator workflow once public content and structure are stable.

### Within Each Story

- Shared models and content sources come before UI wiring.
- Route rendering comes before cross-route integration.
- Public content updates must be reflected before operator overrides are considered complete.

---

## Parallel Execution Examples

### User Story 1

```bash
Task: "Build the bilingual home-page hero, featured recommendations, and discovery sections in src/app/page.tsx"
Task: "Implement the menu browsing route with categories, search, featured items, and availability states in src/app/menu/page.tsx"
Task: "Create reusable meal discovery components for cards, filter chips, search, and detail panels in src/components/site/menu-card.tsx, src/components/site/menu-filters.tsx, and src/components/site/menu-detail.tsx"
```

### User Story 2

```bash
Task: "Build the story page with bilingual brand narrative, highlights, hours, and location in src/app/story/page.tsx"
Task: "Rework the FAQ page into accessible <details>/<summary> disclosures with bilingual answers and a clear return path in src/app/faq/page.tsx"
Task: "Create shared brand-story and FAQ presentation components in src/components/site/brand-story.tsx and src/components/site/faq-list.tsx"
```

### User Story 3

```bash
Task: "Build the operator dashboard shell and content summary panels in src/app/admin/page.tsx"
Task: "Implement operator editing forms and validation for menu items, promotions, hours, location, and brand content in src/components/site/operator-editor.tsx and src/components/site/operator-form.tsx"
```

---

## Implementation Strategy

### MVP First

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Stop and validate the browsing and personalization flow

### Incremental Delivery

1. Deliver the MVP browsing experience first
2. Add restaurant information and FAQ content next
3. Add the operator content surface last
4. Finish with polish, accessibility, and verification

### Parallel Team Strategy

1. One engineer can own the shared content/state foundation
2. Another engineer can prepare the public browsing routes
3. A third engineer can prepare the operator surface after the public data model is stable

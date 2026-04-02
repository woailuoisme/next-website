# Research: 智能自动售餐机官网

## 1. Rendering and Boundary Strategy

**Decision**: Keep pages and layouts server-rendered by default in App Router.

**Rationale**: The public site is mostly content and navigation. Server
rendering keeps the initial bundle small and aligns with Next.js App Router
conventions already used in the repository.

**Alternatives considered**:
- A client-heavy shell for every page. Rejected because it would inflate the
  bundle for no user benefit.
- A fully static export. Rejected because the feature still needs route-level
  metadata and room for future content management.

## 2. State Management Split

**Decision**: Use Zustand for local user preferences and TanStack Query for any
asynchronous content reads.

**Rationale**: Locale and theme are UI preferences, not server state. TanStack
Query fits cacheable content retrieval and future menu/content refresh flows.

**Alternatives considered**:
- Redux or a single global store for everything. Rejected because it would add
  complexity for a small content site.
- Component-local state only. Rejected because locale/theme persistence needs a
  shared, durable store.

## 3. Fetch Layer

**Decision**: Keep Axios as the fetch adapter for content reads and future API
integration.

**Rationale**: Axios is already in the repo and provides a predictable
intermediate layer between query hooks and content sources.

**Alternatives considered**:
- Native `fetch` only. Rejected because the user explicitly requested Axios.
- Direct data imports everywhere. Rejected because it makes later API migration
  harder.

## 4. Content Storage for This Phase

**Decision**: Model content as typed local modules in `src/lib/content` and use
browser persistence for locale/theme.

**Rationale**: There is no backend database or CMS in the repository. A local
content layer is enough to deliver the showcase experience and keep the design
portable.

**Alternatives considered**:
- Introducing a database now. Rejected because it would add unrelated setup and
  was not requested.
- Storing operator changes only in `localStorage`. Rejected because that would
  not be durable enough for a product-level content workflow.

## 5. FAQ Interaction

**Decision**: Use semantic `<details>` and `<summary>` for FAQ disclosure.

**Rationale**: This is accessible by default, requires no extra library, and
keeps the FAQ page server-friendly.

**Alternatives considered**:
- A JavaScript accordion from a UI library. Rejected because it adds client
  code without a meaningful benefit for this use case.

## 6. Localization and Theme

**Decision**: Treat Chinese and English as first-class content variants and
persist the selected locale and theme across visits.

**Rationale**: The feature spec requires bilingual and theme consistency, and
the site should not force a visitor to reselect preferences on navigation.

**Alternatives considered**:
- Server-only locale switching without persistence. Rejected because it would
  make the experience feel unstable.
- Theme-only support. Rejected because the spec explicitly requires bilingual
  content.


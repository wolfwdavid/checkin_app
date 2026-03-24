<!-- GSD:project-start source:PROJECT.md -->
## Project

**C.H.E.C.K.-I.N. Prototype**

A mobile-first web prototype of the C.H.E.C.K.-I.N. method — a private, local-first self-tracking habit companion app. It teaches a seven-step daily reset practice from scratch, reminds the user to do it, lets them log completions with minimal friction, tracks contentment over time, and prominently features a teaching video from Simone (the method creator). This is a website that looks and feels like a native app on phones, built to demo to HR directors as potential clients for fundraising purposes. It is not deployable to the app store.

**Core Value:** A user can learn the seven-step C.H.E.C.K.-I.N. method and build a daily reset habit with zero friction, zero guilt, and complete privacy.

### Constraints

- **Tech stack**: React + TypeScript + Tailwind CSS — specified by project requirements
- **No backend**: Prototype is entirely client-side with local storage
- **Mobile-first**: Must look good on phone screens; desktop is secondary
- **Privacy**: Zero PII collection — no accounts, no tracking, no external data transmission
- **Style spec**: Visual design follows locked style specification (prompts/style_spec.md) — Cormorant Garamond + Inter typography, Harbor Blue (#3E6178) palette, calm sanctuary aesthetic
- **PWA-friendly**: Should be installable as a progressive web app
- **Tone**: Warm, elegant, non-judgmental — no "you failed" language, no streak guilt
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommended Stack
### Core Framework
| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| React | ^19.2.4 | UI framework | Specified by project requirements. v19 is stable with 3+ months of patches. Server components irrelevant here (no backend), but improved hooks and concurrent features benefit UX. | HIGH |
| TypeScript | ^5.7 | Type safety | Specified by project requirements. TS 5.7 is current stable. Catches bugs at compile time, essential for IndexedDB schema correctness. | HIGH |
| Vite | ^8.0.2 | Build tool / dev server | Brand new (March 12, 2026) but recommended for greenfield projects. Uses Rolldown (Rust-based bundler) for 10-30x faster builds. @vitejs/plugin-react v6 drops Babel dependency entirely. For a small prototype, any Vite version works, but v8 is the current recommended starting point. | MEDIUM |
| Tailwind CSS | ^4.2.2 | Styling | Specified by project requirements. v4 is a ground-up rewrite: 5x faster full builds, 100x faster incremental. Zero-config with Vite via `@tailwindcss/vite` plugin. CSS-first configuration replaces tailwind.config.js. | HIGH |
### Local Storage
| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Dexie.js | ^4.3.0 | IndexedDB wrapper | Best-in-class IndexedDB wrapper for structured data. Fluent query API, versioned schema migrations, reactive hooks via `dexie-react-hooks`. Handles check-in history, contentment logs, and settings far better than raw localStorage. Used by 100K+ sites. | HIGH |
| dexie-react-hooks | ^4.2.0 | Reactive DB queries | `useLiveQuery()` hook makes DB reads reactive -- components auto-update when data changes. Eliminates manual state sync between DB and UI. | HIGH |
| localStorage | (built-in) | Simple preferences | Use only for tiny key-value settings (reminder time, theme preference). Dexie handles everything else. | HIGH |
### PWA
| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| vite-plugin-pwa | ^1.2.0 | Service worker + manifest | Zero-config PWA setup for Vite. Auto-generates web manifest and service worker via Workbox. Handles caching, offline support, and install prompts. Confirmed compatible with Vite 5+; likely works with Vite 8 but verify during setup. | MEDIUM |
### Routing
| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| React Router | ^7.13.1 | Client-side routing | Use in Library Mode (SPA) -- no framework mode needed since there is no server. Single package import (`react-router`). Supports loaders for data prefetching if needed later. | HIGH |
### State Management
| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Zustand | ^5.0.12 | App-level state | ~1KB, dead simple API, no boilerplate. Perfect for UI state like current step in guided check-in, modal visibility, notification preferences. Dexie handles persistent data; Zustand handles ephemeral UI state. Prefer over Jotai for this project because the mental model is simpler and there is no complex atomic state. | HIGH |
### UI & Animation
| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Motion (framer-motion) | ^12.38.0 | Animations | The standard React animation library. Import from `motion/react` (rebranded from framer-motion). Handles page transitions, step-by-step guided flow animations, and the calm/elegant motion the style spec requires. | HIGH |
| Lucide React | ^1.0.1 | Icons | Tree-shakable SVG icon library (1,500+ icons). Only icons you import ship in the bundle. Clean, consistent line-icon aesthetic matches the app's calm design language. | HIGH |
### Data Visualization
| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Recharts | ^3.8.0 | Trend charts | React-native chart components built on D3. Best React integration of any chart library. Handles the contentment trend line chart and check-in frequency visualization. Drop-in components, minimal config. | HIGH |
### Date Handling
| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| date-fns | ^4.x | Date formatting & manipulation | Tree-shakable (only import what you use), works with native Date objects (no wrapper classes). Needed for calendar views, streak-free history display, and relative time formatting ("3 days ago"). Preferred over dayjs because tree-shaking produces smaller final bundle for selective use. | HIGH |
### Data Export
| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Native Blob API | (built-in) | JSON/CSV export | No library needed. Create a Blob from JSON.stringify() or CSV string, generate object URL, trigger download via anchor click. Lightweight and sufficient for the export requirement. | HIGH |
### Notifications
| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Notification API | (built-in) | Daily reminders | Browser Notification API is the stand-in for push notifications (per project scope). Request permission on setup, schedule via service worker or setTimeout. No library needed. | HIGH |
## Alternatives Considered
| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Build tool | Vite 8 | Vite 6 | Vite 6 is more battle-tested but Vite 8 is recommended for new projects. If plugin compatibility issues arise with v8, fall back to Vite 6.4 (still receiving security patches). |
| IndexedDB | Dexie.js | idb | idb is thinner but too low-level. This app has structured data (check-ins, contentment logs, steps) that benefit from Dexie's query API and schema versioning. |
| IndexedDB | Dexie.js | localForage | localForage is key-value only. This app needs indexed queries (e.g., "all check-ins in March"). |
| State mgmt | Zustand | Jotai | Jotai's atomic model is overkill here. UI state is simple (current step, active modal). Zustand's single-store model is easier to reason about. |
| State mgmt | Zustand | Redux Toolkit | Massive overkill for a prototype with minimal global state. |
| State mgmt | Zustand | React Context | Context causes full-subtree re-renders. Zustand with selectors avoids this. For a 7-step guided flow with animations, unnecessary re-renders hurt perceived performance. |
| Charts | Recharts | Chart.js | Chart.js is canvas-based, harder to style with Tailwind. Recharts is component-based React, matching the project's architecture. |
| Charts | Recharts | Nivo | Nivo is heavier and more complex. Recharts covers line + bar charts (all we need) with less overhead. |
| Dates | date-fns | dayjs | dayjs has smaller base size (2KB) but date-fns tree-shakes better when you only use 5-6 functions. For selective imports, final bundle is comparable or smaller. |
| Dates | date-fns | Native Intl/Temporal | Temporal API not yet universally available. Intl.DateTimeFormat handles formatting but not manipulation (add days, start of week, etc.). |
| Animation | Motion | CSS animations only | CSS handles simple transitions but the guided 7-step flow, page transitions, and celebration moments need orchestrated sequences that Motion handles elegantly. |
| Animation | Motion | react-spring | react-spring is powerful but Motion has better DX for declarative animations and is the de facto standard. |
| Icons | Lucide | react-icons | react-icons bundles entire icon sets. Lucide tree-shakes per-icon, producing smaller bundles. |
| Routing | React Router 7 | TanStack Router | TanStack Router is excellent but has a steeper learning curve. React Router in library mode is simpler and has much larger ecosystem knowledge base. |
| PWA | vite-plugin-pwa | Manual SW | Writing service workers manually is error-prone and time-consuming. vite-plugin-pwa wraps Workbox with zero config. |
## What NOT to Use
| Technology | Why Not |
|------------|---------|
| Next.js / Remix | Server-side frameworks. This is a client-only PWA with no backend. SSR adds complexity with zero benefit. |
| Firebase / Supabase | Cloud backends. Project is explicitly local-first, no external data transmission. |
| Redux | Boilerplate overhead for a prototype with simple state needs. |
| Moment.js | Deprecated by its own maintainers. Mutates dates. Large bundle. |
| Material UI / Chakra UI | Component libraries fight against custom style specs. The project has a locked visual spec (Cormorant Garamond + Inter, Harbor Blue palette). Tailwind gives full control. |
| Capacitor / Ionic | Native wrappers. Project scope explicitly says "not deployable to app store." |
| Service Worker manual registration | Use vite-plugin-pwa instead. Manual SW registration is a common source of caching bugs. |
## Installation
# Initialize project
# Core dependencies
# Dev dependencies
### Vite Configuration Skeleton
### Tailwind CSS v4 Setup
## Compatibility Notes
| Concern | Status | Mitigation |
|---------|--------|------------|
| Vite 8 + vite-plugin-pwa | UNVERIFIED | vite-plugin-pwa requires Vite 5+. Should work with v8 but test early. Fall back to Vite 6.4 if issues arise. |
| Tailwind v4 + Motion | COMPATIBLE | Both use standard CSS. No conflicts. |
| Dexie + React 19 | COMPATIBLE | dexie-react-hooks works with React 18+. No known React 19 issues. |
| React Router 7 + Vite 8 | COMPATIBLE | Library mode is build-tool agnostic. |
| iOS Safari PWA | WORKS WITH LIMITS | iOS Safari supports service workers and Add to Home Screen. Notification API is limited on iOS -- use in-app notification UI as fallback. |
## Deployment
| Option | Why |
|--------|-----|
| Vercel | Free tier, zero-config Vite deployment, instant previews. Best option for demos. |
| Netlify | Also works. Slightly more setup than Vercel for Vite. |
| GitHub Pages | Free but requires manual build step. Less ideal for rapid iteration. |
## Sources
- [React Versions](https://react.dev/versions) - React 19.2.4 confirmed
- [Vite 8.0 Announcement](https://vite.dev/blog/announcing-vite8) - Rolldown-powered Vite
- [Vite Releases](https://vite.dev/releases) - Version history and support policy
- [Tailwind CSS v4.0](https://tailwindcss.com/blog/tailwindcss-v4) - v4 rewrite details
- [Tailwind CSS v4.1](https://tailwindcss.com/blog/tailwindcss-v4-1) - Latest features
- [Dexie.js](https://dexie.org/) - IndexedDB wrapper documentation
- [dexie npm](https://www.npmjs.com/package/dexie) - v4.3.0 confirmed
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) - PWA plugin documentation
- [React Router](https://reactrouter.com/) - v7 documentation
- [Zustand](https://zustand.docs.pmnd.rs/) - v5 documentation
- [Motion](https://motion.dev/) - Animation library (formerly framer-motion)
- [Recharts](https://www.npmjs.com/package/recharts) - v3.8.0 confirmed
- [Lucide React](https://lucide.dev/guide/packages/lucide-react) - v1.0.1 confirmed
- [LogRocket: Offline-first frontend apps 2025](https://blog.logrocket.com/offline-first-frontend-apps-2025-indexeddb-sqlite/) - IndexedDB vs SQLite comparison
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd:quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd:debug` for investigation and bug fixing
- `/gsd:execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd:profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->

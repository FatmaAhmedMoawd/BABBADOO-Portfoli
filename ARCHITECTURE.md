# BABBADOO — Architecture Documentation (FSD on Next.js App Router)

This project strictly adheres to **Feature-Sliced Design (FSD)** methodology combined with the **Next.js App Router**.

## 1. Directory Structure & Layer Hierarchy

Imports must strictly flow **downwards** from higher layers to lower layers. Cross-imports between slices on the same layer are strictly prohibited.

```
/app                     --> Routing Shell (thin page.tsx, layout.tsx, api routes, sitemap)
/pages                   --> Empty directory with README explaining FSD separation
/public/brand            --> Official verified vector logo assets
/scripts                 --> Content verification & asset validation scripts
/src
  ├── app/               --> Providers, design tokens (tokens.css), Google Fonts
  ├── pages/             --> Page composition views (home, about, individuals, businesses, work, contact)
  ├── widgets/           --> Self-contained composition blocks (header, footer, hero, sliders)
  ├── features/          --> User actions & interactive modules (carousel, contact-form, mobile-nav, reveal)
  ├── entities/          --> Domain models (audience, value, roadmap-item, project, fact)
  └── shared/            --> Foundation layer (ui kit, cn helper, config, seo, facts, typed content)
```

## 2. Layer Definitions & Responsibilities

| Layer | Path | Responsibility |
| :--- | :--- | :--- |
| **App** | `src/app` & `/app` | Global styles, token definitions, font loading, Next.js routing shell. |
| **Pages** | `src/pages` | Assembles full page compositions from widgets. Re-exported in `/app/**/page.tsx`. |
| **Widgets** | `src/widgets` | High-level presentation blocks (Hero, Sliders, Header, Footer). |
| **Features** | `src/features` | Interactive behavior (Embla-powered Carousel, Contact form with zod validation). |
| **Entities** | `src/entities` | Core business concepts and data schemas. |
| **Shared** | `src/shared` | Reusable UI primitives (Button, Card, Heading, Icon, Logo), fact registry, typed copy. |

## 3. Strict Rules

1. **Unidirectional Imports**: `pages` can import from `widgets`, `features`, `entities`, `shared`. `widgets` can import from `features`, `entities`, `shared`. `shared` cannot import from any higher layer.
2. **Public API (Barrel Exports)**: Every slice exposes its capabilities through an `index.ts`. Deep internal imports across slices are forbidden.
3. **Fact Registry**: Any factual claim regarding location, names, contact numbers, or approvals MUST originate from `src/shared/content/facts.ts`.
4. **Logical CSS Only**: Always use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, and `text-start` to support native RTL and future i18n without rewriting CSS.

## 4. How to Add a New Slice

1. Identify the appropriate layer (`entities`, `features`, `widgets`, or `pages`).
2. Create a folder named in `kebab-case` with subdirectories: `ui/`, `model/`, `lib/` as needed.
3. Export public interfaces and components through `index.ts`.
4. Keep strings in `src/shared/content/ar/` rather than hardcoding in JSX.

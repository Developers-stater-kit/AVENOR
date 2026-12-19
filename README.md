# AVENOR — Architectural Residential Showcase Template

Built with **Next.js (App Router)**, **TypeScript (strict)**, **CSS Modules**, a single global **design tokens file**, and **Motion for React** (`LazyMotion` + `next/dynamic` lazy loading).

## Agency Template Architecture

- **Single color & design token file:** [`src/styles/tokens.css`](src/styles/tokens.css)  
  Update palette tokens here to re-theme the entire site across every CSS Module.
- **Centralized JSON content:** [`src/data/`](src/data/)
  - `site.json` — Brand, navigation, hero, manifesto, philosophy, leadership placeholders, resident quotes, enquiry, about, contact, legal pages, 404 copy.
  - `developments.json` — Five residential developments with plans, specs, travel times and documents.
  - `cities.json` — City coordinates, notes and linked developments.
  - `journal.json` — Journal entries and structured article blocks.
  - `images.json` — Image registry, dimensions, alt text, captions and focal positions.
- **Single typed content utility:** [`src/utils/data-content.ts`](src/utils/data-content.ts)  
  All components read written copy and data from this single utility module.
- **Modular & fast:** Below-the-fold interactive sections, full-screen menu overlay, and gallery lightbox are lazy-loaded via `next/dynamic`. Motion runs through `LazyMotion` (`domAnimation`).
- **Portrait placeholders:** Founder and leadership portraits (`T-01` to `T-04`) use `PortraitPlaceholder` frames until real photography is supplied.

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Routes

- `/` — Editorial Home
- `/developments` — Filterable Developments Listing (URL query synced, Grid/List toggle, Mobile Filter Sheet)
- `/developments/[slug]` — Development Detail (`antara`, `talav`, `sthir`, `prakar`, `chhaya`) with Gallery, Lightbox, SVG Floor Plans & Spec Tables
- `/about` — About, Principles, Process & Leadership Placeholders
- `/contact` — Contact & Appointment Calendar Form (Next.js Server Action)
- `/journal` & `/journal/[slug]` — Journal Listing & Article Reader with `SunPathSVG`
- `/privacy`, `/terms`, `/disclaimer`, 404 — Placeholder Legal & Utility Pages

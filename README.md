# AVENOR — V3

Website for AVENOR, a residential developer working in five Indian cities (Bengaluru, Mumbai, Pune,
Ahmedabad, Alibaug). Built with Next.js 15 (App Router), React 19, TypeScript (strict), CSS Modules
and Motion for React. Every route is prerendered as static HTML.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build && npm start

# Production build beside a running `npm run dev` (separate output folder):
NEXT_DIST_DIR=.next-prod npx next build && NEXT_DIST_DIR=.next-prod npx next start -p 3301
```

## Before launch: what is still placeholder

The site is built to be correct when real content arrives. These items are **not real yet**:

| Item | Where | Status |
|---|---|---|
| **Enquiry delivery** | `src/app/actions.ts` | The server action validates, then **discards** the request. The success panel says the team will call. Connect a CRM or transactional-email endpoint before going live. |
| Phone, email, office address | `src/data/site.json` → `brand`, `contact` | Bracketed placeholders, e.g. `[+91 phone number]`. The `tel:` and `mailto:` links are built from them. |
| RERA numbers, legal entity, CIN | `developments.json` → `rera`; footer | Placeholders. Every development page shows its RERA field. |
| Legal text | `site.json` → `legal` | Privacy, terms and disclaimer copy is marked `[Sample copy]` and needs review by AVENOR's legal counsel. |
| Journal copy, authors, dates | `src/data/journal.json` | Marked `[Sample copy]`, `[Author]`, `[Date]`. Read times show `[–]`. |
| Launch years and some figures | `developments.json` | Values like `[year]` are placeholders. No awards, statistics or testimonials are claimed anywhere. |
| Leadership portraits | About › People | `PortraitPlaceholder` frames until photographs are supplied (asset IDs P-01 to P-04). |
| Imagery | `public/images/` | All generated concept visualisation, labelled as such. Galleries for Talav, Sthir, Prakar and Chhaya, and all city images, still reuse shared images. See [`docs/v3-asset-library.md`](docs/v3-asset-library.md). |
| Social links | footer | Point to `#` until the accounts exist. |

## Structure

```
src/
  app/                    routes (home, developments, developments/[slug], about, contact,
                          journal, journal/[slug], privacy, terms, disclaimer, not-found)
  components/
    motion/               Stage, Preloader, Transition (TLink), Cursor, Reveal, MotionProvider
    layout/               Header, MenuOverlay, MobileBar, Footer, PageHead, TextPage
    home/                 the twelve homepage sections
    developments/         listing, detail parts, lightbox, plans, floor-plan SVG
    journal/              list, article parts, sun-path diagram
    forms/                EnquiryForm, VisitCalendar
    ui/                   Media, Button, SectionLabel, StatusTag, DragGallery, CoordinatePlate…
  data/                   site.json, developments.json, cities.json, journal.json, images.json
  styles/                 tokens.css (colour, type, space, motion), typography.css, globals.css
  utils/data-content.ts   the single typed accessor every component reads content through
docs/v3-asset-library.md  image manifest and generation prompts
```

### Design system

- **Colour:** charcoal, ivory, stone, muted bronze and olive, defined once in `tokens.css`. Sections
  pick a surface (`surface-ivory | stone | charcoal | ink | olive`). Each surface sets `--bg`, `--fg`,
  `--line`, `--accent` and `--focus`, so components never hard-code colours.
- **Type:** Fraunces (variable: optical size, weight, softness) for display; Inter Tight for text;
  Geist Mono for coordinates and data. All three are SIL Open Font License, served through
  `next/font` (self-hosted at build time, no runtime Google requests).
- **Header tone:** sections declare `data-surface="dark|light"`. The header samples the section beneath
  it and switches between its transparent and solid states.

### Motion

- **Stage** (`motion/Stage.tsx`) is the single "may content animate yet?" signal. It covers the opening
  sequence and route transitions. An inline script sets `html[data-intro]` to `play` or `skip` before
  first paint:
  - On the homepage it plays on every full load and every reload.
  - On other pages it plays only on the first landing of a browser session.
  - It never plays on back/forward navigation or under `prefers-reduced-motion`, and any click, key
    or scroll skips it.
  - A 7 s failsafe in the Preloader ensures it can never block the page.
- **Hero entrance** is CSS keyframes held by `html[data-intro='play']` and `html[data-stage-hold]`, so
  it does not wait for hydration. Other entrances use Motion components gated by `useStageReady()`.
- **Route transitions:** `TLink` runs either a curtain or a shared-image expansion (`expandFrom`). Browser
  back and forward use normal Next.js navigation.
- **Scroll storytelling** uses `useScroll` and sticky layouts only. Native scrolling is never hijacked.
  The pinned horizontal Lifestyle section is a CSS media query (≥1024px, motion allowed); elsewhere it
  is a swipe row.
- **Cursor:** desktop only (`hover: hover` and `pointer: fine`). It adds a label disc next to the
  system pointer and never hides or replaces it.
- **Motion loading:** `LazyMotion` with `domMax`, loaded synchronously (an async loader left elements that were already in view at load stuck mid-reveal).

## Verification (December 2026, production build)

Tested with headless Chrome (Playwright scripts, not Lighthouse) against `next start`.

**Functional checks, all passing:**
- Shared-image transition from a card to a detail page.
- Breadcrumb navigation, then browser back and forward, ending on the correct page with no overlay left
  blocking input.
- Filter state restored from the URL (`/developments?status=completed`).
- Reduced motion: the intro is skipped.
- First visit: the intro completes in about 4.7s and releases scroll. On return visits it is skipped.
- Keyboard:
  - The first Tab stop is "Skip to content".
  - The menu moves focus to Close, traps focus, closes on Escape, returns focus to Menu, and releases
    the scroll lock.
- Form: an empty submit focuses the error summary; a valid submit shows the confirmation.
- No console errors or page errors across these flows.

**Lab metrics:**
- Desktop is unthrottled.
- "Mobile" is 390×844 with 4× CPU slowdown and about 9 Mbps / 170 ms.
- LCP is taken before any scrolling. CLS is measured through a full scroll of the page.

| Page | Desktop LCP / CLS / TBT | Mobile LCP / CLS / TBT |
|---|---|---|
| `/` (return visit) | 0.6 s / 0.009 / 0.16 s | 4.0 s / 0.001 / 1.7 s |
| `/developments` | 1.9 s / 0 / 0.03 s | 4.7 s / 0 / 1.7 s |
| `/developments/antara` | 0.5 s / 0 / 0.08 s | 1.8 s / 0 / 1.7 s |
| `/about` | 0.4 s / 0 / 0.07 s | 1.4 s / 0 / 1.6 s |
| `/contact` | 1.8 s / 0 / 0.02 s | 6.0 s / 0 / 1.5 s |
| `/journal` | 0.3 s / 0.015 / 0.03 s | 5.1 s / 0 / 0.8 s |

**Reading these numbers:**
- Layout stability is good throughout.
- Desktop is fast.
- On throttled mobile, LCP and TBT are weak:
  - Hydrating a motion-heavy page costs roughly 1.5 s of main-thread time at 4× slowdown.
  - On text-led pages, LCP is the headline paragraph fading in after hydration.
- Chromium does not count the full-viewport hero photograph as an LCP candidate, so the homepage LCP
  is its headline text.
- The next step would be deferring hydration of below-the-fold sections, and moving more text-first
  entrances to CSS, as the hero already does.

**Contrast:** computed per surface. Lowest ratios: body text 11.9:1, muted text 5.55:1, bronze accent
4.77:1 (on stone). All meet AA for normal text.

No accessibility audit by assistive-technology users has been done. Keyboard and focus behaviour was
scripted and checked. Do not claim WCAG conformance until an audit is done.

# Ashritha Supermarket — Brand Website

**Part of Ashritha Group**

A static, editorial corporate brand website for **Ashritha Supermarket** built with Next.js App Router, strict TypeScript, Tailwind CSS, and locally bundled typography and imagery.

> **Scope Notice:** This is an informational, brand-elevating corporate website. It intentionally excludes e-commerce, product SKUs, live pricing, promotions engines, shopping lists, customer accounts, backend APIs, contact/lead submission forms, tracking, analytics, and browser storage (`localStorage` / `sessionStorage`). Sample store entries (`Demo Market A` and `Demo Market B`), illustrative visuals, and draft privacy copy are clearly marked until verified client inputs are supplied.

---

## Website Routes

| Module | Route | Purpose |
| --- | --- | --- |
| Homepage | `/` | Corporate hero, Ashritha Group intro, 6 departments preview, experience pillars, kitchen inspiration, featured sample stores, and support guidance |
| Departments | `/departments/` | Editorial showcase of the six core aisles: Produce, Rice and pulses, Dairy, Cooking essentials, Snacks, and Home care |
| In-Store Experience | `/experience/` | Store atmosphere, placeholder quality pillars, and static kitchen inspiration stories (Tomato Pappu, Lemon Rice, Vegetable Upma) |
| Store Directory | `/stores/` | Informational directory featuring fictional sample entries `Demo Market A` and `Demo Market B` with live search and local area filtering |
| About | `/about/` | Corporate introduction and Ashritha Group identity |
| Contact | `/contact/` | Informational visit support, help topics, and verified-channel placeholders |
| Privacy | `/privacy/` | Draft informational privacy notice confirming static-only, no-tracking, no-data-collection operation |
| Custom 404 | `/404.html` | Editorial not-found page with direct navigation back to Home, Stores, and Departments |

---

## Design System & Architecture

- **Framework:** Next.js App Router (`output: 'export'`, `trailingSlash: true`) generating a standalone static `out/` directory
- **Language & Styling:** Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`), Tailwind CSS v4, CSS variables
- **Brand Tokens:** Leaf (`#14583F`), Cream (`#FFFAEF`), Mango (`#FFBF38`), Tomato (`#B63824`), Ink (`#192E25`)
- **Typography:** Self-hosted `Nunito` (headings) and `DM Sans` (body, minimum 16px) loaded locally from `src/fonts/` via `next/font/local`
- **Centralised Static Data:**
  - `src/data/site.ts` — brand identity, navigation links, corporate/contact/privacy copy
  - `src/data/departments.ts` — six core departments
  - `src/data/experience.ts` — store pillars and kitchen inspiration stories
  - `src/data/stores.ts` — fictional sample store entries
  - `src/lib/stores.ts` & `src/lib/navigation.ts` — pure filtering and navigation helpers

---

## Installation

Prerequisites: **Node.js 20+** (verified on Node v24.14.0) and **npm**.

```bash
npm install
```

If running Playwright tests in a fresh environment without cached Chromium binaries, install Chromium once:

```bash
npx playwright install chromium
```

---

## Development

Start the local development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Testing & Verification

Run individual quality checks:

```bash
# Strict TypeScript check
npm run typecheck

# ESLint (Next.js core-web-vitals + TypeScript rules)
npm run lint

# Unit and component tests (Vitest + React Testing Library)
npm run test

# Browser acceptance tests against static out/ export (Playwright)
npm run test:e2e
```

Run the complete build + verification pipeline:

```bash
npm run verify
```

---

## Static Build & Preview

Generate the static export into `out/`:

```bash
npm run build
```

> **Note:** `npm run build` runs `next build` followed by `node scripts/finalize-static-export.mjs`, which normalizes nested Next.js 16 static RSC segment directories on Windows so static file servers serve client-prefetched `__next.*.__PAGE__.txt` files without 404s.

Preview the exported static site locally:

```bash
npm run preview
```

This serves `out/` at `http://localhost:3000`. All routes support direct entry, browser refresh, and the custom `404.html` page.

---

## Screenshots

Captured from the production static `out/` build across desktop (`1440x900`) and mobile (`390x844`) viewports in [`docs/screenshots/`](./docs/screenshots/):

- [Desktop Homepage](./docs/screenshots/desktop-home.png)
- [Desktop Departments](./docs/screenshots/desktop-departments.png)
- [Desktop Experience](./docs/screenshots/desktop-experience.png)
- [Desktop Store Directory](./docs/screenshots/desktop-stores.png)
- [Desktop About](./docs/screenshots/desktop-about.png)
- [Desktop Contact](./docs/screenshots/desktop-contact.png)
- [Desktop Privacy](./docs/screenshots/desktop-privacy.png)
- [Mobile Homepage](./docs/screenshots/mobile-home.png)
- [Mobile Departments](./docs/screenshots/mobile-departments.png)
- [Mobile Store Directory](./docs/screenshots/mobile-stores.png)

---

## Client Inputs Needed Before Publication

Before publishing live, replace placeholder entries in `src/data/` and `public/images/` with client-verified assets:

1. Official Ashritha Supermarket logo and brand guidelines
2. Approved corporate story, mission copy, and brand pillars
3. Approved descriptions and verified photography (with usage rights) for all six departments and editorial stories
4. Verified store names, street addresses, map directions links, opening hours, and in-store facilities (replacing `Demo Market A` and `Demo Market B`)
5. Verified customer support phone numbers and email addresses
6. Approved final Privacy Notice wording

### Illustrative Placeholder Image Credits

Local assets in `public/images/` are open-licensed Wikimedia Commons / Openverse photographs included purely as illustrative placeholders until client photography is supplied:

- `hero-supermarket.jpg` — Produce display at Syracuse Cooperative Market (CC BY-SA 4.0, Wikimedia Commons)
- `dept-produce.jpg` — Woven basket with colourful vegetables (CC BY 2.0, Wikimedia Commons)
- `dept-rice-pulses.jpg` — Rice and black lentils (CC BY-SA 4.0, Wikimedia Commons)
- `dept-dairy.jpg` — Fresh curd in clay bowl (CC BY-SA 4.0, Wikimedia Commons)
- `dept-cooking-essentials.jpg` — Culinary spices and aromatics on banana leaves (CC BY 2.0, Wikimedia Commons)
- `dept-snacks.jpg` — Traditional Tamil snack murukku (CC BY-SA 3.0, Wikimedia Commons)
- `dept-home-care.jpg` — Folded white cotton washcloths (CC BY 2.0, Flickr / Openverse)
- `experience-aisle.jpg` — Supermarket center aisle (CC BY-SA 4.0, Wikimedia Commons)
- `story-tomato-pappu.jpg` — Dal fry with fresh coriander (CC BY-SA 4.0, Wikimedia Commons)
- `story-lemon-rice.jpg` — Lemon rice dish (CC BY-SA 4.0, Wikimedia Commons)
- `story-vegetable-upma.jpg` — Bowl of vegetable upma (CC BY 2.0, Wikimedia Commons)

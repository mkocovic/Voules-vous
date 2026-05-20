# Voulez-Vous — Cabaret Lounge

Marketing site for **Voulez-Vous Cabaret Lounge** — two locations: Chicago (Willowbrook, IL) and Naples (Bonita Springs, FL).

Built with Next.js 16 (App Router) + TypeScript + Tailwind v4 + Motion + next-intl. Static-friendly, fully SEO-instrumented (Open Graph, structured data, sitemap, robots).

---

## Prerequisites

- **Node.js 20+** (Next.js 16 requires Node 18.18+, recommend 20 LTS or 22)
- **npm** (ships with Node) — or pnpm/yarn if you prefer

Check your versions:
```bash
node --version   # should print v20.x or later
npm --version
```

---

## Install

From the project root:

```bash
npm install
```

This installs all dependencies into `node_modules/`.

---

## Run the dev server

```bash
npm run dev
```

Opens on http://localhost:3000 with Turbopack hot-reload.

---

## Build for production

```bash
npm run build       # produces an SSR/SSG build under .next/
npm start           # runs the production server locally
```

For a **static export** (single dump of HTML you can host on any static CDN):

```bash
npm run build:static
npm run preview     # serves the static `out/` folder via `npx serve`
```

The static export lands in `out/`.

---

## Lint & format

```bash
npm run lint        # ESLint check
npm run lint:fix    # ESLint with autofix
npm run format      # Prettier write
npm run format:check
```

---

## Project structure

```
src/
├── app/
│   ├── [locale]/              # all routed pages (next-intl locale segment)
│   │   ├── layout.tsx         # global metadata + Organization/WebSite JSON-LD
│   │   ├── page.tsx           # home (Hero, Locations, FAQ, etc.)
│   │   ├── chicago/page.tsx   # Chicago — Restaurant schema + content
│   │   ├── naples/page.tsx    # Naples — Restaurant schema + content
│   │   ├── meni/              # menu list + dynamic /meni/[slug] for each menu
│   │   ├── about/page.tsx
│   │   ├── private-events/page.tsx
│   │   ├── gift-cards/page.tsx
│   │   └── contact/page.tsx
│   ├── icon.png               # favicon (Next.js convention)
│   ├── apple-icon.png         # iOS home-screen icon
│   ├── robots.ts              # /robots.txt generator
│   ├── sitemap.ts             # /sitemap.xml generator
│   └── globals.css            # Tailwind v4 entry + brand tokens
│
├── components/
│   ├── hero.tsx, navigation.tsx, footer.tsx, faq-section.tsx, …
│   ├── about-page.tsx, gift-cards-page.tsx, private-events-page.tsx
│   ├── location-page-layout.tsx     # shared layout used by Chicago + Naples
│   ├── layout/
│   │   ├── page-shell.tsx           # nav + footer + scroll progress wrapper
│   │   ├── json-ld.tsx              # injects <script type="application/ld+json">
│   │   └── …
│   ├── menu/                        # menu tree + category components
│   └── ui/space-carousel.tsx        # location-page image carousel
│
├── data/
│   ├── locations.ts        # Chicago + Naples seed data (slug, name, address, menus)
│   ├── menus.ts            # Kitchen + Bar — categories and items
│   └── faqs.ts             # FAQ Q&A used by accordion AND JSON-LD
│
├── lib/
│   ├── seo.ts              # SITE constants + JSON-LD builders + pageMetadata helper
│   ├── api.ts              # thin wrappers over local data (`getLocation`, `getMenu`, …)
│   ├── types.ts
│   ├── image.ts
│   └── utils.ts
│
└── i18n/
    ├── routing.ts          # locales driven by NEXT_PUBLIC_LOCALES env
    └── request.ts

public/
├── logo.png, logo-text.png             # brand wordmarks (transparent PNG)
├── og-image.png                        # not used (we point OG to /images/chihome.png)
└── images/                             # all hero/location/menu/etc. images
    ├── chihome.png, naphome.JPG        # main location heroes (used in OG)
    ├── chef.png                        # About page portrait
    ├── locations/                      # per-venue galleries (chicago_*, naples_*)
    └── menu/                           # menu item & category images
```

---

## Common edits — where to look

| Want to change… | File |
|---|---|
| Site name, description, URL, OG defaults, opening hours, location coordinates | `src/lib/seo.ts` (`SITE`, `LOCATIONS`, `OPENING_HOURS_SPEC`) |
| Footer links / addresses / hours layout | `src/components/footer.tsx` |
| Header navigation links | `src/components/navigation.tsx` |
| Homepage hero (logo, tagline, timings) | `src/components/hero.tsx` |
| Homepage FAQ copy (also drives JSON-LD) | `src/data/faqs.ts` (`HOMEPAGE_FAQS`) |
| Gift Cards FAQ copy (also drives JSON-LD) | `src/data/faqs.ts` (`GIFT_CARD_FAQS`) |
| Gift Cards form (amounts, presets, designs) | `src/components/gift-cards-page.tsx` (`presetAmounts`, `MIN_AMOUNT`, `cardDesigns`) |
| Chicago copy + spaces + stats | `src/app/[locale]/chicago/page.tsx` |
| Naples copy + spaces + stats | `src/app/[locale]/naples/page.tsx` |
| About story / pillars / mission / vision | `src/components/about-page.tsx` |
| Menu categories + items | `src/data/menus.ts` |
| Sitemap / robots | `src/app/sitemap.ts` and `src/app/robots.ts` |

---

## Environment variables

`.env.local` is the local override. Currently only locale config is used:

```env
NEXT_PUBLIC_LOCALES=en
NEXT_PUBLIC_DEFAULT_LOCALE=en
```

To add Spanish back, set `NEXT_PUBLIC_LOCALES=en,es`. Note: most copy is English-only — add Spanish translations in `src/data/menus.ts`, `src/data/faqs.ts`, etc. before enabling.

---

## Deploy

### Vercel (recommended)

The project is already wired for Vercel. On a fresh checkout:

```bash
npm install -g vercel       # if you don't have the CLI
vercel login
vercel link                 # link this folder to your Vercel project
vercel                      # preview deployment
vercel deploy --prod        # production deployment
```

A fresh `vercel link` will create `.vercel/project.json` with your project IDs.

### Static export to any host

```bash
npm run build:static
```

Upload everything inside `out/` to your CDN / S3 / GitHub Pages / etc.

---

## SEO checklist (already done)

- Per-page `metadata` with title, description, canonical, OG image, Twitter card
- `Organization` + `WebSite` JSON-LD on every page (from layout)
- `Restaurant` (LocalBusiness) JSON-LD on Chicago + Naples — full address, geo coords, opening hours, menu URL, capacity, amenities
- `FAQPage` JSON-LD on home + gift-cards (synced with rendered accordion via `src/data/faqs.ts`)
- `BreadcrumbList` JSON-LD on every inner page
- `/sitemap.xml` and `/robots.txt` auto-generated
- Favicon and Apple touch icon (Next.js convention via `src/app/icon.png` and `src/app/apple-icon.png`)

To add Google Search Console / Bing Webmaster verification, uncomment the `verification` block in `src/app/[locale]/layout.tsx` and add the provider IDs.

---

## Tech stack

- **Next.js 16** (App Router, Turbopack dev)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Motion** (`motion/react`) for animations
- **next-intl** for i18n routing
- **next/font/google** for Inter + Playfair Display

---

## License

Proprietary — © Voulez-Vous. All rights reserved.

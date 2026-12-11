# Malaysia Youth MUN Conference — Pre-launch Website

The Phase 01 digital presence of the Malaysia Youth MUN Conference (MYMUN) — a Coming Soon brand reveal at [malaysiayouthmun.com](https://malaysiayouthmun.com).

**Aesthetic:** Contemporary Malaysian Diplomacy — Optima, Diplomatic Navy, Royal Gold, Heritage Ivory, and an original songket-inspired geometry library.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS
- Static generation — no backend, no database, no external APIs
- Deploys to Vercel out of the box

## Develop

```bash
npm install
npm run dev
```

Served at `http://localhost:3000`.

## Build

```bash
npm run build     # production build
npm run start     # serve production build locally
npm run typecheck # tsc --noEmit
npm run lint      # eslint
```

## Project structure

```
src/
  app/
    layout.tsx           Root layout, metadata, viewport
    page.tsx             Single-page composition
    globals.css          Brand tokens, @font-face for Optima, reduced-motion
    opengraph-image.tsx  1200x630 social sharing image (generated at build)
    robots.ts            Non-production disallow, production allow
    sitemap.ts           Single URL sitemap
    icon.png             Favicon (from approved emblem)
    apple-icon.png       Apple touch icon
  components/
    SiteHeader.tsx
    ComingSoonHero.tsx
    BrandEmblem.tsx
    ConferenceIntroduction.tsx
    SiteFooter.tsx
    songket/
      BungaTabur.tsx         Scattered geometric motif (SVG <pattern>)
      PucukRebung.tsx        Bamboo-shoot triangle border
      BungaPecahLapan.tsx    Eight-point floral geometry
      OrnamentalDivider.tsx  Fine gold rule with diamond centre
  content/
    site.ts              All approved public copy — the single source of truth
public/
  logo/                  Approved emblem (dark/light/transparent PNGs)
  fonts/                 Optima (regular, medium, bold, italic)
```

## Updating public copy

All publicly visible strings live in `src/content/site.ts`. Changing the conference window, venue, headline, or introduction never requires touching presentation components.

Fields:
- `conference` — name, short name, domain, URL
- `announcement` — eyebrow, headline, tagline, supporting statement
- `period` — label, qualifier
- `venue` — label, locality
- `curator` — prefix, name, society note
- `introduction` — heading, body, closing
- `footer` — copyright year
- `seo` — title, description

## Brand tokens

Defined in `src/app/globals.css` as CSS custom properties and in `tailwind.config.ts` for utility classes.

| Token | Value |
|---|---|
| `diplomatic-navy` | `#081A34` — primary background |
| `royal-gold` | `#EBC16A` — emblem, ornament, select typography |
| `heritage-ivory` | `#F5F2EA` — primary text |
| `midnight-blue` | `#142D4E` — tonal depth |
| `antique-gold` | `#B38B40` — secondary ornament |
| `hibiscus-maroon` | `#862C3B` — reserved ceremonial accent (unused this phase) |

## Typography

- **Optima** — loaded locally from `public/fonts/` via `@font-face`. Used for the wordmark, hero headline, section titles.
- **Avenir Next** — body copy, via system/variable fallback (`var(--font-avenir)`).
- **Montserrat** — functional typography (dates, metadata, UI labels). Loaded via `next/font/google`.
- **Cormorant Garamond** — ceremonial italic (tagline, closing). Loaded via `next/font/google`.

**Font licensing note:** The Optima TTF files bundled under `public/fonts/` are for internal development. For production, confirm the organiser's commercial Optima licence and replace with licensed webfont files. `Marcellus` (Google Fonts, SIL OFL) is the documented fallback when licensed Optima is unavailable.

## Songket pattern system

Three original SVG-based motifs, built as reusable React components:

| Motif | Role | Typical use |
|---|---|---|
| **Bunga Tabur** | Scattered radial bloom on a grid | Tonal background fields behind sections |
| **Pucuk Rebung** | Bamboo-shoot triangle band | Footer border, horizontal dividers |
| **Bunga Pecah Lapan** | Eight-point radial geometry | Hero edge ornaments, ceremonial panels |

Patterns ship at low opacity (≤25%) per the brand guidelines ("Keep a generous unpatterned reading area"). The system is designed to carry forward unchanged into future posters, certificates, lanyards, social media and conference materials.

**Cultural note:** These are simplified geometric interpretations, not traced textile reproductions. The brand guideline PDF recommends consulting Malaysian textile practitioners before using named historical motifs as official artwork.

## SEO & social

- **Open Graph image** — generated at build time by `src/app/opengraph-image.tsx` using `next/og`. 1200×630 PNG, uses the brand palette and songket geometry. Not rasterised from the website.
- **Favicon / apple-touch-icon** — the approved dark-background emblem.
- **sitemap.xml** and **robots.txt** — static routes.
- **Robots policy** — non-production environments disallow indexing; production allows after organiser approval (`VERCEL_ENV === "production"`).

## Accessibility

- Semantic landmarks: `<header>`, `<main>`, `<section>` with `aria-labelledby`, `<footer>`.
- All songket patterns and decorative accents use `aria-hidden="true"` and `focusable="false"`.
- Primary announcement, conference name and conference window are real HTML text.
- Focus-visible outline uses Royal Gold at 1px with 3px offset.
- Contrast: body uses Heritage Ivory on Diplomatic Navy (ratio > 11:1). Gold is reserved for headlines and large text.
- `prefers-reduced-motion` disables all transitions and animations.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import in Vercel — framework will be detected as Next.js.
3. No environment variables are required for Phase 01.
4. Add the `malaysiayouthmun.com` domain and point DNS per Vercel's instructions.
5. After the organiser approves public launch, production builds (`VERCEL_ENV=production`) automatically expose a permissive `robots.txt`.

## Asset inventory

Supplied by the organiser:
- `logos/MYMUN Conference Logo-transparent.png` — primary emblem, used site-wide
- `logos/MYMUN Conference Logo-darkbg.png` — favicon source
- `logos/MYMUN Conference Logo-whitebg.png` — print reference
- `optima/*.TTF` — Optima family (regular, medium, bold, italic)
- `MYMUN_Visual_Identity_Guidelines (1).pdf` — brand standard v1.0

## Documented assumptions

- The emblem contains UKM crest elements. Per the brand PDF (Status: proposed), final crest artwork is subject to institutional approval. Request confirmation from the organiser and UKM before public launch.
- "United Nations UKM" is rendered as the UKM student-society name (with the clarifying line *"The United Nations Society of Universiti Kebangsaan Malaysia"*) to avoid any implication of United Nations affiliation or endorsement.
- Optima TTFs bundled for local development only — confirm commercial webfont licensing before public launch.
- No contact email, social links, mailing list, registration, countdown or committee information appears anywhere in the source or in metadata, per the Phase 01 restriction list.

## Phase 02 and beyond

The architecture is designed to expand without a visual rebuild:
- Add new routes under `src/app/` (committees, speakers, registration, etc.)
- Add new brand tokens or tweak existing values in `tailwind.config.ts` + `globals.css`.
- Songket components accept size, opacity and colour props, so they scale to new layouts.
- Keep `src/content/site.ts` as the single source of truth for public copy.

# Magdalena Linkova — Portfolio

Senior Product Designer portfolio. Built with [Astro](https://astro.build) — static output,
no UI framework, no unnecessary dependencies.

> **Branding note:** the designer identity is **Magdalena Linkova**. "Arfure" is only this
> project's domain/repo name — it is never used as the designer's identity anywhere on the
> site. See the full brief in this repo's history for the complete rationale.

## Status: Stage 1 — Portfolio shell

Per the build brief, this repo is deliberately staged:

- [x] **Stage 1 — Portfolio shell**: Astro project, design tokens, `BaseLayout`, navigation,
      footer, homepage, `/work`, `/contact`, and placeholder routes for the three case
      studies (`/work/advanced-trading`, `/work/markets`, `/work/proof-wallet`).
- [ ] **Stage 2 — Visual refinement**: adjust the shell based on feedback before adding more
      content.
- [ ] **Stage 3 — Asset inventory**: once Advanced Trading screenshots are provided, inspect
      and map every asset to a section before building anything.
- [ ] **Stage 4 — Advanced Trading**: build the full case study from the approved asset map.
- [ ] **Stage 5 — Testing**: full route/responsive/console/asset-correctness pass before
      calling it done.

Markets and Proof Wallet remain placeholders until their content/assets are provided.

## Running locally

```
npm install
npm run dev       # http://localhost:4321
npm run build     # static output to dist/
npm run preview   # serve the production build locally
```

## Structure

```
src/
  components/   Navigation, Footer, Hero, SectionLabel, CaseStudyHero, CaseStudyMeta,
                FeaturedWork, WorkListItem, AiDesignSystems, BackToWork
  layouts/      BaseLayout
  pages/        index, work, contact, work/advanced-trading, work/markets, work/proof-wallet
  data/         work.js — case study listing data (titles, descriptions, links)
  styles/       tokens.css (design tokens), global.css (base styles + typography utilities)
public/
  images/       advanced-trading/, markets/, proof-wallet/ — drop real screenshots here
  favicon.svg
```

Components listed in the original brief but not yet built (`ImagePair`, `ImageGrid`,
`ImageSpecimen`, `Lifecycle`, `NextCaseStudy`) are deferred to Stage 4, once the Advanced
Trading asset inventory exists — building them earlier without real content would mean
guessing at their shape.

## Design tokens

Single fixed dark theme (no light mode) — values are exact per the brand brief:

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#09090A` | Page background |
| `--color-text-primary` | `#F2F0EB` | Headings, primary text |
| `--color-text-secondary` | `#98989D` | Metadata, nav, labels |
| `--color-text-soft` | `#C8C6C1` | Body copy |
| `--color-border` | `#28282C` | Hairline dividers only |
| `--color-accent` | `#C1352B` | One restrained accent — links/CTAs only, never a fill |

Typography, spacing (4-based scale) and section-label conventions (`01 / LABEL`) are defined
in `src/styles/tokens.css` and `global.css`. See `AGENTS.md`-equivalent guidance in this
README's "Design principles" section below before adding new UI.

## Design principles (from the build brief)

- No gradients, neon, glassmorphism, fake 3D, decorative crypto imagery, generic UX
  illustrations, excessive rounded cards/shadows, or template-like dashboard cards.
- Typography creates hierarchy — not decorative UI. Very large display headlines, compact
  uppercase section labels, generous line-height.
- Generous whitespace; not every section is a card. Thin hairline dividers, not shadows.
- Every image must have a purpose — a screenshot answers a question or proves a decision,
  never decoration.
- **Never generate, invent, or guess case-study screenshots.** Real assets are provided
  separately; until then, sections show an explicit "Image coming soon" placeholder.
- Case studies follow: Problem → What made it hard → How I approached it → Product journey
  → Key design decisions → Edge cases → Outcome. They explain decisions, not just display
  screens.

## TODO before this goes live

- Real LinkedIn URL and email address (currently placeholders in `Footer.astro` and
  `contact.astro`).
- Production domain in `astro.config.mjs`'s `site` field.
- Advanced Trading, Markets, and Proof Wallet screenshots in `public/images/`.

# Arfure — Design System (developer handoff)

A complete, self-sufficient spec of the Arfure design system, adapted from an original
Bitcoin Suisse fintech design handoff. The visual language (dark-first, restrained, Swiss
neo-grotesque, single red accent, tabular numerics) is carried over verbatim; the product
and content context has been generalised from a crypto-finance app to a personal portfolio.

**How to use this document:** these are *design references*, not framework-bound code.
Recreate the tokens and components using whatever stack the portfolio is built in (plain
CSS, Tailwind, React, etc.), following its established patterns. Token values are exact —
copy them verbatim, do not round to a different grid or swap in a library's defaults.

**Fidelity:** high — final colours, type, spacing, radii, shadows and interaction states.

---

## 1. Brand & product context

Arfure is a personal portfolio site. Character: precise, restrained, Swiss-influenced. A
neo-grotesque typeface, a single confident brand red against a true greyscale ramp, tabular
figures wherever numbers align in columns (stats, dates, metrics), generous tap targets,
quiet shadows. Colour is used sparingly and always with intent — one accent colour, plus
green/red reserved strictly for status (e.g. availability, build/deploy state) if the site
ever surfaces any — never decorative.

---

## 2. Content & copy rules

- **Tone:** precise, factual, confident. No exclamation marks, no hype, **no emoji**.
- **Person:** plain imperatives for actions ("View project", "Download résumé", "Get in
  touch"); neutral nouns for navigation ("Work", "About", "Contact"). Let the work speak —
  avoid "we"/marketing voice.
- **Casing:**
  - **Title Case** — page titles, primary nav, project titles
  - **Sentence case** — body copy, descriptions, captions
  - **UPPERCASE** — only small overline labels (e.g. "SELECTED WORK", "2021 — PRESENT")
- **Numbers (load-bearing):** use `font-variant-numeric: tabular-nums` anywhere figures
  align in columns (dates, stats, durations). Signed deltas (if any) are always shown with
  an explicit sign and direction, paired with green/red per the status rule above.
- **Labels are terse:** short nav items, short filter chips (e.g. "All / Design / Code"),
  "See all".

---

## 3. Theming model

Light is the **default** (`:root`). Dark is available, scoped to
`:root[data-theme="dark"], .dark` — set `data-theme="dark"` on `<html>` **or** add `.dark`
to any container to opt that subtree into dark. Pick one as the site default; both are fully
themed.

Semantic tokens (`--surface-*`, `--text-*`, `--border-*`, `--icon-*`) are the only things
components should reference. The raw ramps (`--color-neutral-*`, `--color-red-*`, …) exist so
the semantic layer can be re-pointed per theme — don't consume them directly in components.

---

## 4. Colour

### 4.1 Raw ramps (light → dark value per theme)

| Token | Light | Dark |
|---|---|---|
| `--color-neutral-white` | `#FFFFFF` | `#FFFFFF` |
| `--color-neutral-50` | `#F9F9F9` | `#151516` |
| `--color-neutral-100` | `#EEEEEE` | `#222225` |
| `--color-neutral-200` | `#DDDDDD` | `#333336` |
| `--color-neutral-300` | `#C7C7C7` | `#3B3B44` |
| `--color-neutral-400` | `#AAAAAA` | `#54545A` |
| `--color-neutral-500` | `#8F8F8F` | `#77777C` |
| `--color-neutral-600` | `#6F6F6F` | `#898989` |
| `--color-neutral-700` | `#505050` | `#B0B0B0` |
| `--color-neutral-800` | `#383838` | `#CFCFCF` |
| `--color-neutral-900` | `#262626` | `#F5F5F5` |
| `--color-neutral-black` | `#000000` | `#070707` |
| `--color-red-50` | `#FFF9FA` | `#2C0808` |
| `--color-red-100` | `#FBE7EA` | `#460F0F` |
| `--color-red-200` | `#F3C1CA` | `#5E1515` |
| `--color-red-300` | `#E68495` | `#791B1B` |
| `--color-red-400` | `#DB4761` | `#B70826` |
| **`--color-red-500`** (brand) | **`#CF0A2C`** | **`#E42949`** |
| `--color-red-600` | `#A10D27` | `#F14563` |
| `--color-red-700` | `#721021` | `#F193A3` |
| `--color-red-800` | `#5B0B0B` | `#FBE7EA` |
| `--color-green-100` | `#E3F4E3` | `#122E12` |
| `--color-green-200` | `#BFE5BF` | `#315B31` |
| `--color-green-300` | `#7FCB7F` | `#538853` |
| `--color-green-400` | `#40B340` | `#72C172` |
| **`--color-green-primary500`** | **`#009900`** | **`#90FA90`** |
| `--color-green-600` | `#087B08` | `#A8FCA8` |
| `--color-green-700` | `#095609` | `#CEFFCE` |
| `--color-error-100` | `#FCE6EA` | `#412020` |
| `--color-error-primary200` | `#D0576C` | `#FF617B` |
| `--color-error-300` | `#B11530` | `#FF99AA` |
| `--color-yellow-100` | `#FFF6E0` | `#382800` |
| `--color-yellow-200` | `#F7E2AC` | `#5A3C00` |
| `--color-yellow-300` | `#F4D583` | `#A3752A` |
| **`--color-yellow-primary400`** | **`#F0C75A`** | **`#F0C75A`** |
| `--color-yellow-500` | `#B28B25` | `#FFE49C` |
| `--color-yellow-600` | `#8F6E1E` | `#FBF1D5` |
| `--color-blue-100` | `#B7D3ED` | `#84C4FF` |

Extra greyscale ramp used by a few source Figma frames: `--grayscale-gray-00 #FBFBFB`,
`-01 #F4F4F4`, `-02 #E5E5E5`, `-03 #D6D6D6`, `-04 #A8A8A8`, `-05 #8D8D8D`, `-06 #6F6F6F`,
`-07 #525252`, `-08 #393939`, `-09 #262626`, `-10 #1A1A1A`, `-11 #111111`,
`--grayscale-white #FFFFFF`.

### 4.2 Semantic tokens (what components use)

**Surfaces**

| Token | Light | Dark |
|---|---|---|
| `--surface-default` | neutral-50 `#F9F9F9` | neutral-50 `#151516` |
| `--surface-elevated` (cards) | white `#FFFFFF` | neutral-100 `#222225` |
| `--surface-subtle` | neutral-100 | neutral-200 |
| `--surface-hover` | neutral-100 | neutral-200 |
| `--surface-focus` | neutral-200 | neutral-300 |
| `--surface-primary` | red-500 | red-500 |
| `--surface-input` | neutral-50 | neutral-50 |
| `--surface-input-hover` | neutral-100 | neutral-200 |
| `--surface-overlay` (scrim) | `rgba(0,0,0,0.2)` | `rgba(255,255,255,0.15)` |
| `--surface-success` / `-error` / `-warning` | green-100 / error-100 / yellow-100 | same tokens, dark values |
| `--surface-card-tooltip-default` | white | neutral-100 |
| `--surface-skeleton-fill` | `rgba(0,0,0,0.06)` | `rgba(255,255,255,0.12)` |
| `--backgrounds-and-borders-bg-main` | `#FFFFFF` | `#1A1A1A` |

Button surfaces: `--surface-button-primary-hover` = red-600 · `-primary-focus` = red-500 ·
`-primary-disabled` = red-200 (light) / red-100 (dark) · `--surface-button-secondary` = white
(light) / neutral-100 (dark) · `-secondary-hover` = neutral-100 (light) / neutral-200 (dark) ·
`--surface-button-tertiary-hover` / `-focus` = red-100.
Toggle surfaces: `--surface-toggle-off` = neutral-200 (light) / neutral-100 (dark) ·
`--surface-toggle-primary-on` = red-500 · `--surface-toggle-secondary-on` = neutral-900 (light) /
neutral-300 (dark).

**Text**

| Token | Light | Dark |
|---|---|---|
| `--text-heading-primary` | neutral-900 `#262626` | white `#FFFFFF` |
| `--text-heading-secondary` | neutral-800 | neutral-900 `#F5F5F5` |
| `--text-body-primary` | neutral-800 `#383838` | neutral-900 `#F5F5F5` |
| `--text-body-secondary` | neutral-700 `#505050` | neutral-800 `#CFCFCF` |
| `--text-body-tertiary` | neutral-600 `#6F6F6F` | neutral-700 `#B0B0B0` |
| `--text-on-primary` | white | white |
| `--text-success` | `#009900` | `#90FA90` |
| `--text-error` | `#D0576C` | `#FF617B` |
| `--text-warning` | `#F0C75A` | `#F0C75A` |
| `--text-disabled` | red-50 | neutral-700 |
| `--text-disabled-secondary` | neutral-300 | neutral-700 |
| `--text-on-success` / `-on-error` / `-on-warning` | green-700 / error-300 / yellow-600 | same tokens, dark values |

**Borders**

`--border-divider` = neutral-100 (light) / neutral-300 (dark) · `--border-input` = neutral-100 /
neutral-300 · `--border-input-hover` = neutral-200 / neutral-400 · `--border-input-focus` =
neutral-900 · `--border-input-error` = error-primary200 · `--border-button` = neutral-200 /
neutral-400 · `--border-button-hover` = neutral-200 / neutral-400 · `--border-button-focus` =
neutral-400 / neutral-500 · `--border-button-disabled` = neutral-100 / neutral-200 ·
`--border-focus-ring` = blue-100 · `--border-tabs-indicator-underline` = `--surface-primary`
(light) / red-500 (dark) · `--border-toggle-off` = neutral-100 / neutral-400 ·
`--border-toggle-primary-on` = red-400 · `--border-toggle-secondary-on` = neutral-400.

**Icons**

`--icon-primary` = neutral-900 (light) / white (dark) · `--icon-secondary` = red-500 ·
`--icon-tertiary` = neutral-600 / neutral-500 · `--icon-success` = green-primary500 ·
`--icon-error` = error-primary200 · `--icon-warning` = yellow-primary400 · `--icon-toggle` = white
· `--icon-on-success` / `-on-error` / `-on-warning` = green-700 / error-300 / yellow-600.

Every icon paints from `--icon-primary` / `--icon-secondary`, so setting those vars on a parent
re-tints the icons inside (Button and Chip should do exactly this to match icons to their label
colour).

### 4.3 Colour usage rules

- Brand red is the **single** accent: primary buttons/CTAs, logo mark, active nav/tab
  indicators, key icons. One primary red action per view. Never a large red fill behind
  content.
- Neutrals do nearly all structural work.
- Green/red, if used at all, is reserved for status — never decorative.
- Imagery is sparse; when present it skews cool and high-contrast to sit on dark surfaces.
- **No decorative gradients, textures or patterns.** Flat fills only. A gradient is only
  acceptable baked into a logo mark, if one exists.
- No coloured left-border accent cards.

---

## 5. Typography

- **Brand face:** *Suisse Int'l* (Swiss Typefaces, commercial). Substituted here with
  **Hanken Grotesk** (Google Fonts) — closest free neo-grotesque. To go pixel-exact, drop the
  licensed Suisse Int'l `.woff2` files into `tokens/` and replace the `@import` in `fonts.css`
  with `@font-face` rules.
- **Mono:** *PT Mono* — ships verbatim; use for tabular figures, code snippets, dates.

```css
--font-sans: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI',
             'Helvetica Neue', Arial, sans-serif;
--font-mono: 'PT Mono', ui-monospace, 'SF Mono', 'Roboto Mono', Menlo, monospace;
--font-weight-regular: 400;  --font-weight-medium: 500;
--font-weight-semibold: 600; --font-weight-bold: 700;
```

| Style | Class | Size | Line | Weight | Tracking | Use |
|---|---|---|---|---|---|---|
| Display L | `.arf-display-l` | 56px | 64px | 700 | −0.01em | hero headline |
| Display M | `.arf-display-m` | 44px | 52px | 700 | −0.01em | large numbers/stats |
| H1 | `.arf-h1` | 32px | 40px | 700 | −0.005em | page titles |
| H2 | `.arf-h2` | 26px | 34px | 700 | −0.003em | section titles |
| H3 | `.arf-h3` | 22px | 28px | 600 | 0 | card/project titles |
| H4 | `.arf-h4` | 18px | 24px | 600 | 0.005em | sub-sections |
| H5 | `.arf-h5` | 16px | 24px | 700 | 0.005em | row emphasis |
| Body L | `.arf-body-l` | 16px | 24px | 400 | 0.005em | lead copy |
| **Body M** | `.arf-body-m` | **14px** | 20px | 400 | 0.01em | **workhorse body** |
| Body S | `.arf-body-s` | 12px | 16px | 400 | 0.01em | sub-labels, captions |
| Body XS | `.arf-body-xs` | 10px | 14px | 400 | 0.02em | dense meta |
| Overline | `.arf-overline` | 10px | 14px | 600 | 0.08em | UPPERCASE labels |
| Mono | `.arf-mono` | 14px | 20px | — | — | `tabular-nums`, code, dates |

Tracking rule: slight **positive** tracking at small sizes, **negative** on large display
numbers/headlines. Bold for headings; Regular/Medium for body.

---

## 6. Spacing, radius, controls

```css
/* 4-based spacing scale */
--space-xxs: 4px;  --space-xs: 8px;   --space-sm: 12px;  --space-ms: 16px;
--space-md: 24px;  --space-lg: 32px;  --space-xl: 48px;  --space-xxl: 64px;

/* Radius */
--radius-none: 0px;  --radius-xs: 4px;   /* chips, tags */
--radius-md: 8px;    /* buttons, inputs, small cards */
--radius-lg: 12px;   /* cards, sheets */
--radius-xl: 16px;   /* large cards, modals */
--radius-full: 999px;/* pills, toggles, avatars */

/* Control heights */
--control-h-sm: 32px; --control-h-md: 40px; --control-h-lg: 48px;
--hairline: 1px;
```

`colors.css` also ships raw **unitless** floats (`--spacing-100: 4` … `--spacing-800: 64`,
`--border-radius-*`, `--size-*`) generated straight from Figma variables. Multiply by `1px` in
`calc()` when a length is needed from those; prefer the px aliases above in day-to-day use.

Density: dense but breathable — list rows ~12px vertical rhythm with 1px hairline dividers.
Tap targets never below 44px.

---

## 7. Elevation

```css
--elevation-none: inset 0 0 0 1px var(--border-divider);
--elevation-sm: 0 2px 4px rgba(0,0,0,0.16), 0 0 1px rgba(0,0,0,0.18);   /* nav bars, sticky headers */
--elevation-md: 0 4px 8px rgba(0,0,0,0.16), 0 0 1px rgba(0,0,0,0.16);   /* cards, dropdowns */
--elevation-lg: 0 8px 16px rgba(0,0,0,0.16), 0 0 1px rgba(0,0,0,0.14);  /* popovers, menus */
--elevation-xl: 0 24px 48px rgba(0,0,0,0.20), 0 0 1px rgba(0,0,0,0.12); /* modals, drawers, sheets */
```

Used sparingly. The 1px hairline is the lowest "elevation". In dark mode, separation comes
mostly from **fill steps**, not shadows or borders.

---

## 8. Interaction & motion

- **Hover:** backgrounds step one surface level (`--surface-hover`); primary red → `red-600`.
- **Press:** subtle `scale(0.98)` on buttons.
- **Focus:** dark ring on inputs (`--border-input-focus`); `--border-focus-ring` (blue) for
  keyboard focus.
- **Transitions:** 120–160ms ease on hover/background. Toggle knob uses a cubic slide.
  No bounce, no infinite decorative loops. Respect `prefers-reduced-motion`.
- **Overlays:** scrim `rgba(0,0,0,0.2)` light / `rgba(255,255,255,0.15)` dark behind modals and
  sheets. Sticky headers sit on a **solid** surface rather than blur.

---

## 9. Layout

- Cards: `--surface-elevated` fill + 1px `--border-divider` + `--radius-lg` (12px) +
  `--elevation-sm`.
- Lay out sibling groups with flex/grid + `gap`, not margins on each child.
- Sticky nav header sits on a solid surface, not blur, per the motion rules above.
- If the portfolio ever shows charts/sparklines (e.g. GitHub activity), keep them minimal:
  positive lines tint toward green/neutral, negative toward red; axis chrome near-invisible.

---

## 10. Component API reference

Props below are the exact signatures from the source handoff; re-implement the same API
surface in whatever framework the portfolio uses.

### Button — `components/buttons/Button`
Primary action control. Red `primary` is the single highest-emphasis action per view.
```ts
variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost'   // default 'primary'
size?: 'sm' | 'md' | 'lg'                                  // default 'md'
icon?: ComponentType         // leading icon
trailingIcon?: ComponentType // e.g. IconChevronDown
iconOnly?: boolean           // square icon button, default false
fullWidth?: boolean          // default false
disabled?: boolean
type?: 'button' | 'submit' | 'reset'
onClick?, children?
```
Heights map to `--control-h-*`; radius `--radius-md`. Primary: `--surface-primary` fill,
`--text-on-primary`, hover `red-600`. Secondary: `--surface-button-secondary` +
`--border-button`. Tertiary/ghost: transparent, hover `--surface-button-tertiary-hover`.
Button sets `--icon-primary` internally so icons match the label colour.

### Input — `components/forms/Input`
Labeled text field (contact form, etc). `--surface-input` fill, 8px radius; focus lifts to
elevated surface with a dark ring. Error turns the border `--border-input-error` red.
```ts
label?: ReactNode
error?: ReactNode    // also reddens the border
helper?: ReactNode   // shown when no error
leading?: ComponentType  // leading icon
trailing?: ReactNode     // e.g. char count
// + all native input attributes
```

### Toggle — `components/forms/Toggle`
Pill track + white knob (`--icon-toggle`). On = red (primary) or dark (secondary). Useful for
a light/dark switch.
```ts
checked?: boolean                       // default false
onChange?: (checked: boolean) => void
variant?: 'primary' | 'secondary'       // default 'primary'
size?: 'sm' | 'md'                      // default 'md'
disabled?: boolean
```

### Card — `components/display/Card`
Elevated surface container with optional title/action header and footer. The base unit for
project tiles, case-study summaries, etc.
```ts
title?: ReactNode         // rendered as an h3
action?: ReactNode        // right-aligned header slot
footer?: ReactNode
padding?: number          // px, default 16
interactive?: boolean     // hover affordance, default false
children?
```

### Badge — `components/display/Badge`
Small status pill. Tone maps to semantic surface/text tokens. Useful for tech-stack tags,
"available for work" status, etc.
```ts
tone?: 'neutral' | 'positive' | 'negative' | 'warning' | 'brand'  // default 'neutral'
dot?: boolean       // leading status dot, default false
size?: 'sm' | 'md'  // default 'md'
```

### Chip — `components/display/Chip`
Pill-shaped selectable filter chip, **32px** tall. Selected = solid dark fill. Good for
project-category filters.
```ts
selected?: boolean   // default false
dot?: string         // CSS colour for a leading status dot
icon?: ComponentType
disabled?: boolean
```

### Tabs — `components/display/Tabs`
Underline tab bar. Active tab shows the red indicator
(`--border-tabs-indicator-underline`) + primary text. Controlled.
```ts
items: Array<{ label: ReactNode; value: string } | string>
value?: string
onChange?: (value: string) => void
```

### Icons — `components/icons/Icon*`
All on a **24×24** grid, solid/filled with the occasional red accent stroke. Each takes only
`{ className?, style? }` and paints from `--icon-primary` / `--icon-secondary`.

Generic set carried over from the source system (drop what the portfolio doesn't need):
`IconArrowDown` `IconArrowLeft` `IconArrowRight` `IconArrowUp` `IconCheckmark`
`IconChevronDown` `IconChevronLeft` `IconChevronRight` `IconChevronUp` `IconCopy` `IconCross`
`IconExternalLink` `IconEye` `IconEyeCrossed` `IconFilter` `IconHome` `IconInfo` `IconLock`
`IconMinus` `IconMore` `IconPlus` `IconRefresh` `IconSearch` `IconSend` `IconSettings`
`IconStarFilled` `IconWarning`.

**No emoji, no unicode pictographs as UI icons.**

### Optional — finance-specific components (reference only)

The source handoff included crypto/finance components that don't apply to a portfolio site
but are kept here in case a future "stats" or "metrics" section needs the pattern:

- **CurrencyIcon** — circular badge for an asset ticker with brand colour + glyph.
- **ChangeValue** — signed percentage/amount with a direction arrow (green up / red down).
- **AssetRow** — list row: icon, name, right-aligned value + change/sub-label.

---

## 11. Source file map (this design system)

```
design-system/
  README.md                 this file
  tokens/
    styles.css               single CSS entry point — @imports everything below
    fonts.css                 font imports + --font-* vars
    colors.css                colours; light :root default + :root[data-theme="dark"], .dark
    typography.css            --type-* scale + .arf-* utility classes
    spacing.css                --space-*, --radius-*, --control-h-*, --hairline
    elevation.css              --elevation-*
```

Consumers link exactly one stylesheet: `<link rel="stylesheet" href="design-system/tokens/styles.css">`.

## 12. Caveats

- **Suisse Int'l is commercial** — Hanken Grotesk is a substitute. PT Mono ships verbatim.
- This spec was adapted from a Bitcoin Suisse fintech design handoff (finance-specific
  content/components generalised or marked optional above); the visual tokens (colour,
  type, spacing, radius, elevation) are unchanged from that source.
- No component source code was provided — components above are specs to re-implement, not
  ready-made files.

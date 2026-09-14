---
name: arfure-design-system
description: Apply the Arfure portfolio design system (colour, typography, spacing, radius, elevation, motion, and component API) whenever creating or styling any page, component, or asset for this portfolio. Use for new UI, restyling existing UI, adding a component, or reviewing a design/CSS change for consistency with the system.
---

# Arfure Design System

Full spec lives in `design-system/README.md`; token source lives in
`design-system/tokens/` (`styles.css` is the single entry point — link only that one file).
Read `design-system/README.md` before building non-trivial UI; this file is the fast-path
checklist for everyday work.

## Non-negotiables

- **One accent colour.** Brand red (`--surface-primary` / `--color-red-500`) is the single
  highest-emphasis colour per view — primary CTA, active nav/tab indicator, logo, key icons.
  Never a large red fill behind content, never a second accent colour.
- **Neutrals do the structural work.** Surfaces, borders, and most text come from the
  `--surface-*` / `--text-*` / `--border-*` neutral tokens, not the raw colour ramp directly.
- **No decorative gradients, textures, or patterns.** Flat fills only.
- **No emoji or unicode pictographs as UI icons.** Use the `Icon*` component set instead.
- **Tabular numerics.** Any aligned figures (dates, stats, durations) get
  `font-variant-numeric: tabular-nums`, ideally via `.arf-mono`.
- **Always reference semantic tokens** (`--surface-*`, `--text-*`, `--border-*`, `--icon-*`)
  in components — never the raw `--color-*` ramp directly, so theming stays swappable.

## Casing & copy

- Title Case: page titles, nav, project titles.
- Sentence case: body copy, descriptions.
- UPPERCASE: small overline labels only (e.g. `.arf-overline`).
- Plain imperatives for actions ("View project"), neutral nouns for nav ("Work", "About").
- No exclamation marks, no hype, no emoji.

## Type scale (class → use)

`.arf-display-l/m` hero/stat numbers · `.arf-h1`–`.arf-h5` headings · `.arf-body-l/m/s/xs`
body copy (`.arf-body-m` is the workhorse) · `.arf-overline` uppercase labels · `.arf-mono`
tabular/code/dates. Full sizes/weights/tracking table in `design-system/README.md` §5.

## Spacing / radius / elevation

- Spacing (4-based): `--space-xxs` 4 → `--space-xxl` 64.
- Radius: `--radius-xs` 4 (chips) · `--radius-md` 8 (buttons/inputs) · `--radius-lg` 12
  (cards) · `--radius-xl` 16 (modals) · `--radius-full` 999 (pills/avatars).
- Card recipe: `--surface-elevated` fill + 1px `--border-divider` + `--radius-lg` +
  `--elevation-sm`.
- Elevation is used sparingly; in dark mode, prefer fill steps over shadows for separation.

## Interaction

Hover steps one surface level (`--surface-hover`; primary red → `red-600`). Press = subtle
`scale(0.98)`. Transitions 120–160ms ease; respect `prefers-reduced-motion`. Modals/sheets
sit on a scrim (`--surface-overlay`); sticky headers use a solid surface, not blur.

## Components to reuse (spec in README §10)

Button, Input, Toggle, Card, Badge, Chip, Tabs, Icon\*. Build new UI out of these first;
only add a new component when none of these fit, and give it the same token-driven shape
(variants/sizes via props, colours via semantic tokens, no hard-coded hex values).

## When reviewing or writing CSS/components

1. Check colours resolve through semantic tokens, not raw hex or raw `--color-*` values.
2. Check spacing/radius use the scale, not arbitrary px values.
3. Check only one primary-red element is the highest-emphasis action in the view.
4. Check dark mode: does the component look correct under `[data-theme="dark"]`/`.dark`
   without extra overrides (it should, if tokens were used correctly)?
5. Check text casing and copy tone match §2 above.

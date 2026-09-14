# Arfure

Personal portfolio site. Static HTML/CSS/JS — no build step, no dependencies.

## Viewing it locally

Open `index.html` directly in a browser, or serve the folder so relative paths behave the
same as they will once deployed:

```
python3 -m http.server 8080
```

then visit `http://localhost:8080`.

## Editing the content

Everything you'd want to change lives in `index.html`, marked with `<!-- TODO -->` comments:

- Your name/brand (replaces "Arfure" in the header, hero, and footer)
- The hero headline and intro paragraph
- The three project cards under "Recent projects" (title, description, tags, link)
- The "About" bio, stats, and skills list
- Your email address and GitHub/LinkedIn links in "Get in touch"

No build step is needed — edit the text, save, and refresh the page.

## Deploying

Any static host works (GitHub Pages, Netlify, Vercel, Cloudflare Pages) — point it at the
repo root; `index.html` is the entry point.

## Design system

The visual language for this site (colour, typography, spacing, radius, elevation, motion,
and component API) lives in [`design-system/`](design-system/README.md), with CSS tokens in
[`design-system/tokens/`](design-system/tokens/styles.css).

A Claude Code skill at [`.claude/skills/arfure-design-system`](.claude/skills/arfure-design-system/SKILL.md)
applies these rules automatically whenever UI is built or reviewed in this repo — so if you
ask Claude Code to add a new section or component later, it'll match the existing look.

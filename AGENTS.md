# Portfolio — instructions for AI coding tools

This is the design portfolio of **Magdalena Linkova**, a UX/UI designer.
Readers are senior recruiters, hiring managers, and AI screening tools.
Magdalena is a designer, not a developer. Explain changes in plain, simple English.

## Structure

```
portfolio/
├── index.html           ← HOME PAGE (intro, case study cards, recommendations, about, contact)
├── assets/
│   ├── styles.css       ← identical copy in every folder
│   ├── images/          ← portrait + case study thumbnails
│   └── files/           ← CV PDF
├── AGENTS.md            ← this file (read by Cursor and other tools)
├── CLAUDE.md            ← points Claude Code to this file
├── README.md            ← short guide for Magdalena
├── CASE_STUDY_GUIDE.md  ← structure and building blocks for a new case study
├── markets/             ← 01 Markets → Trading
├── design-system/       ← 02 Design System + AI
├── advanced-trading/    ← 03 Advanced Trading
├── security/            ← 04 Security (Passkeys + EAS)
└── client-center/       ← 05 Client Center
```

Case study order (home page + "next case study" links follow it): Markets → Design System + AI →
Advanced Trading → Security → Client Center. Markets leads because it has real numbers; Design System + AI
is second because the AI workflow is the rarest skill.
Security covers two features (EAS and Passkeys) in one compact page, not two separate case studies.
Every page is built. The home page links to all five case studies; each case study links to the next one.

## Adding a case study

Follow `CASE_STUDY_GUIDE.md`: it lists the sections, what each one is for, and the HTML building blocks to use.
Reuse the existing classes from `styles.css`; only add new CSS if no existing block fits.

## Tech

- Plain HTML and CSS. No framework, no build step.
- The only JavaScript is a short script at the bottom of pages with videos: it stops them for
  people who turned on "reduce motion". Copy it to any new page with videos.
- Open any case study's `index.html` in a browser to preview.
- Each case study folder is self-contained: it links its own `assets/styles.css`, so the folder
  works when opened or moved on its own.
- **The `styles.css` copies must stay identical.** When you change styles, make the same change in
  every case study's `assets/styles.css` (or copy the updated file over the others), then check all pages.
- Font: Inter from Google Fonts, with system fallbacks.
- Do not convert to React, Tailwind or any framework unless Magdalena asks.

## CSS rules (important)

`assets/styles.css` is organised in numbered sections (see the comment at the top).

1. **Each element is styled in one place.** To change something, find and edit that rule.
   Never add a new rule further down to override it.
2. **Screen sizes:** changes for smaller screens go only in section 10 (Tablet, max 960px)
   or section 11 (Phone, max 720px). Do not create new `@media` blocks.
3. **No `!important` (only exception: hiding video controls). No `style=""` in the HTML.** Add or reuse a class instead.
4. **Use the tokens** in `:root` (colors, `--radius`, `--page-padding`, `--label-col`).
   Things that should line up with the section headings use `var(--text-col-start)`.
5. Grids use `minmax(0, 1fr)` so long words can't make columns uneven.

## Layout details that were fixed on purpose — keep them

- **Quotes break between sentences.** Each sentence in a short quote is wrapped in
  `<span class="s">`. Keep doing this for new quotes. On phones each sentence gets its own line.
- **Section labels** (`01 / Starting point`) must stay on one line. Keep them short (max ~22 characters).
- **Error states:** the three captions line up under the three screens in `failure-states.png`.
  The column sizes in `.states-captions` match that image. If the image changes size or layout,
  update those numbers.
- **Cropped screenshots:** `.crop--order-form`, `.crop--open-orders` and `.crop--error-states`
  show part of a bigger image. If you replace `order-architecture.png` or `failure-states.png`
  with a different layout, update the crop numbers and check the result.
- **Mobile screens:** captions sit above the phones so all three start at the same height.
- **Images open full size:** every screenshot is wrapped in `<a class="zoom" ...>`.
- The nav `.wrap` needs `width: 100%`, or the logo touches the links.

## Home page

- `index.html` holds: intro, five case study cards (`case-card`), recommendations (`recs`), about with
  portrait and CV download (`about-split`, `fact-rows`, `cv-button`), and contact.
- Card thumbnails live in `assets/images/thumb-*.jpg`, cropped to 16:10 at 760x475.
- The CV is `assets/files/Magdalena-Linkova-CV.pdf`. Replacing it keeps the same file name.
- Recommendations are real LinkedIn quotes, shortened. Don't invent or reword them beyond trimming.
- If the case study order changes, update BOTH the home page cards and the "next case study" link
  at the bottom of each case study.

## Videos

- Screen recordings are looping videos, not GIFs (GIFs are 5–10x larger).
- Each video has a `.webm` and an `.mp4` source, and a poster image (its first frame) in `images/`.
- Markup: `<video class="media" autoplay muted loop playsinline disablepictureinpicture disableremoteplayback preload="metadata" poster="…" aria-label="…">`
  with the **mp4 source first**, then webm (Safari can fail on webm and then shows its player controls).
- Videos never show player controls: `styles.css` hides them (the only place `!important` is allowed).
- For big improvements, show the recording full width in a `showcase`, with the explanation in a `decision` block underneath.
- To convert a GIF: flatten transparent areas onto #09090a, then encode H.264 (mp4) and VP9 (webm) with ffmpeg.

## Content rules

- Plain, short English. Active voice. Say what happened, not marketing claims.
- **Never invent facts:** no made-up metrics, dates, team members, research or quotes.
  If something is missing, ask Magdalena.
- Confirmed facts for Advanced Trading:
  - Role: sole UX/UI designer.
  - Worked with: product owner, stakeholders, BFF and front-end developers, QA, compliance.
  - Timeline: February to September 2026, with a pause (the project was frozen until July).
  - Status: live since September 2026.
  - First release: Market, Limit and Stop orders. Advanced strategies (TWAP, VWAP, POV) come later.
  - Design was reviewed with the Trade Desk and the business. The Trade Desk brought edge cases,
    for example clients with several accounts in the same currency.
  - Open questions were resolved with the business in a final decisions document.
  - Clients can skip the order preview because frequent traders asked for fewer clicks and the
    business agreed. It is off by default and can be turned back on in Settings.
  - Problem: the old simple trade flow already had Market, Limit and Stop, but capped order size.
    Bitcoin Suisse's ultra-high-net-worth clients often hit the cap, so they placed orders through their
    relationship manager (RM). Options trading had recently launched, but only through RMs. Advanced
    Trading is meant to hold derivatives in the future. Evidence: Trade Desk feedback, client requests via
    RMs, and a business decision. Business drivers she confirmed: Trade Desk overload (manual orders),
    platform modernization (looked dated next to other platforms), and attracting active traders.
  - When she started, the business decided trading gets its own main-menu item and advanced trading fully
    replaces the simple trade flow. She redesigned the whole product layout: simple trading on the other
    pages (like Kraken and Coinbase), Advanced Trading as a separate menu item, and a left navigation with
    expanded (icons + labels) and compact (icons only) views.
  - No access to clients: tested with traders (Trade Desk) and relationship managers.
  - The TradingView chart (especially the white-label version) was dropped because it was too expensive.
  - before-state.png shows the OLD simple trade modal (From/To, Instant Execution) over Portfolio, with the
    navigation expanded (icons + labels). after-state.png shows Advanced Trading with the navigation compact.
    Together they show both navigation views.
  - Missing images to add later: simple trade on a regular page, Figma canvas with questions.
- Confirmed facts for Design System + AI:
  - Part 1 (from Jan 2025): three contradicting design systems, no variables, no documented light/dark
    mode, became one system. 128 variables across 3 collections (Alias 13, Brand 51, Mapped 64),
    5 groups (text, surface, icon, border), semantic naming, documented components.
  - Part 2 (2026): AI compatibility. Figma MCP + a 400+ line custom skill ("figma-helper") + the Bitcoin
    Suisse repo connected through VS Code Copilot. Magdalena prompts in VS Code, the design appears in
    Figma using real components and variables.
  - Hardest part: the licensed font (Suisse Int'l) can't load in the Figma plugin sandbox. Fix: set text
    with Inter as fallback FIRST, then apply the real DS text style. Order matters. Written into the skill.
  - Result: about 85% of AI-generated designs follow the system correctly; components stay editable.
  - Real skill rules to quote: "Never invent colors, fonts, spacing, or icons", single approved library,
    no-primitive-first rule, variable-binding gate, text-style gate.
  - This page deliberately breaks the visual rhythm: code blocks, a pipeline diagram and a timeline
    instead of full-width product screenshots.
- Confirmed facts for Client Center (short case study):
  - Live. Started March 2026, finished recently. Web and mobile.
  - Before: clients reached their relationship manager (RM) by email, phone, Telegram and WhatsApp,
    which led to phishing attacks. Goal: one secure communication channel.
  - Clients talk to their RM there and also receive system messages from the bank.
  - Worked closely with RMs through several iterations; usual team plus RMs.
  - The page stays dark; the product screenshots are light mode (use frame--light / mobile-row--light).
  - Screenshot names and contacts (Alexander Joss, Maya Andrews, Maciej Consultancy) are placeholder data.
- Confirmed facts for Security (EAS + Passkeys, one compact case study, not two separate ones):
  - Role: sole UX/UI designer. Worked with: PO, FE, BFF, stakeholders, compliance (usual team, no legal this time).
  - Both Passkeys and EAS are live in production. EAS also works on mobile; Passkeys section shows web only.
  - EAS = External Account Service, Bitcoin Suisse's name for the checks a new withdrawal account must
    pass: account details, proof of ownership, email confirmation, SMS confirmation, 24-hour lock.
    9 backend states are shown to clients as 4 statuses (Action required, Activating, Ready to use,
    Attention) — shown via a real screenshot of the account list with status chips, not a diagram.
  - Design principles behind EAS: no surprises (explain the whole journey up front), always show whose
    move it is, absolute time over countdowns ("Ready Fri 17 Jul, 14:32"), say nothing about the reason
    when a risk/compliance case can't be explained (not used in this page, but informs future ones).
  - Passkeys are a 2FA method: they replace the 6-digit authenticator code, NOT the password.
    Offered with "Continue" or "Maybe later"; explained again in Settings; at sign-in the client can
    type the code or tap "Passkey". A new device is approved with a 6-digit code sent by email.
  - The link between the two: on the Withdrawal Accounts page, a "Verify it's you" window asks the
    client to confirm with a passkey. Headline: "Passkeys, and extra checks for new withdrawal accounts."
    Don't describe the page as "signing in and adding a withdrawal account".
  - EAS story = THREE NEW SECURITY LAYERS (email code, SMS code, 24-hour lock) added after the existing
    account details + proof of ownership steps, all shown as one progressive timeline. Do NOT feature
    the network selector or proof of ownership screens; they are not part of this story.
  - Decisions on the page (Problem / Decision / Why): 01 one timeline shown on every step,
    02 a ready date instead of a countdown, 03 passkeys offered with "Maybe later" while the 6-digit
    code stays available. No numbers, no Figma fixes.
  - Passkeys images: passkey-upsell.png (Decision 03), passkey-modal.png (Settings), passkey-choice.png
    (sign-in), passkey-verify.png (close-up of "Verify it's you", cropped from eas-bridge.jpg). Small
    dialogs use `frame frame--fit` so they show at their own size, always in the left column.
  - Screenshot data (repeated withdrawal amounts on the account detail page) is placeholder data.
- Confirmed facts for Markets → Trading (Markets page + asset page, one connected project):
  - Role: sole UX/UI designer. Timeline: May to August 2026. Live since 5 August 2026.
  - Worked with: PO, FE, BFF, stakeholders, legal, compliance. Tested internally with client-facing
    teams and the Trade Desk; testing with real clients was not possible.
  - Problem found in PostHog: almost no trades started from Markets, nearly all from Portfolio.
    Markets had no visible Trade button; the asset page had Trade but hid all other actions behind
    the three-dot menu, so it felt like a dead end.
  - Shipped: primary Trade button on every Markets row; asset page with a Trade banner and all
    available actions listed in a panel that stays in view; mobile bottom bar (Use your Bitcoin /
    Trade Bitcoin); both pages moved to the dark theme; the new Markets page (Quick Wins).
  - Results (PostHog, 4 weeks after vs 4 weeks before): +15% trades started from Markets and asset
    pages; +34% conversion from visit to opening a trade. Show only these two numbers.
  - Next best action: designed, not live. One suggestion at a time, in this priority:
    Discover→Trade, Hold→Stake, Earn→Stake more, Optimize→Lend/Borrow (only with collateral and a
    sensible loan-to-value), Secure→Proof Wallet (only if eligible). Only actions available for that
    asset, never buy/sell suggestions.
  - Magdalena used Claude for the analytics exploration and set up the design system for AI tools.
- Screenshot data (names, prices, numbers) is placeholder data from Figma.
- **Alt text must describe what the image actually shows.**
- **Confidentiality:** screenshots must not show real people's names or real client data.

## Before you finish any change

Check the page at these widths: **1440, 1180, 820 and 390 px**.
- No sideways scrolling on any width.
- Nav links fit on one line (desktop and tablet).
- No heading or quote ends with one word alone on the last line.
- Borders and columns line up.
Then tell Magdalena in plain words what you changed and where.

## Known open items (image fixes, done in Figma)

Markets:
- `next-best-action.png` and the asset page recording: "Some text here how Staking BTC works…" placeholder.
- Markets recordings and full page: Top Daily Winners shows the same negative values as Losers;
  the sidebar highlights Portfolio instead of Markets.

Advanced Trading:

- `select-order-type.png`: every card repeats the Market description.
- `failure-states.png`: "CHF XY" placeholder, and the totals next to the small BTC amounts are wrong.
- `hero-mockup.png`, `order-architecture.png`, `market-discovery.png`, `after-state.png`:
  a real person's name in the header.
- `before-state.png`: "Good afternoon, Colin" and a real-looking portfolio value.
- `markets-mobile-3.png`: Solana is labelled "USDC".

Replaced images keep the same file names.

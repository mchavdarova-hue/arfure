# How to add a new case study

This guide explains how a case study in this portfolio is built: which sections it has, what each one is for, what to write, and which building blocks to use.

Use it when you add a new project (for example `markets/`), and give it to Cursor or Claude Code together with your notes.

`advanced-trading/` is the reference. When in doubt, copy how it does something.

---

## 1. Before you start: collect the facts

Answer these in a notes file first. Short answers are fine. The case study is built from them, and nothing should be invented.

**The basics**
- Project name, and one sentence on what it is
- Company and product
- Your role (sole designer? lead? part of a team?)
- Who you worked with (roles only, no names)
- Timeline (start and end month; mention pauses if there were any)
- Status (live since when / in development / concept)
- Platforms (web, mobile, both)

**The story**
- What was the problem, or what was missing before?
- Who are the users, and what were they trying to do?
- What made it hard? (rules, risk, complexity, old systems, conflicting needs)
- What were the 2–3 most important design decisions, and why did you make them?
- What did you say no to, or leave for later?
- Who reviewed or tested the design, and what changed because of it?
- Which edge cases or error states did you design?

**The result**
- What shipped, or what is the current state?
- Any number: usage, conversions, fewer support questions, faster task time, adoption
- What did you learn? (optional)

**Images**
- A "before" screenshot, if there was an old version
- The main screen
- 3–8 detail screens that prove your decisions (states, errors, mobile, flows)

---

## 2. Folder structure

Copy the `advanced-trading` folder and rename it. Use lowercase with dashes.

```
portfolio/
├── advanced-trading/
├── markets/
└── eas/                     ← new case study
    ├── index.html           ← links assets/styles.css
    └── assets/
        ├── styles.css       ← copy it from markets/assets (don't restyle per page)
        ├── images/
        └── video/           ← only if you have screen recordings
```

Then:
- Replace the text and images.
- Delete sections you don't need (see the table below).
- Update the "Next case study" link in the footer of the **previous** case study so it points to the new one.

> `markets/` is the best starting point for pages with videos and data results. `advanced-trading/` is best for pages with many screenshots and states.

---

## 3. Page structure at a glance

A recruiter spends 1–3 minutes on a case study. The **top of the page** must tell the whole story on its own. Everything below is proof.

| # | Section | Needed? | What it answers | Building block |
|---|---|---|---|---|
| – | **Hero** | Required | What is this, what was my role, is it real? | `hero`, `meta-row`, `glance`, `hero-mockup` |
| 01 | **Starting point** | Required | What was wrong or missing before? | `section-grid` + `before-after` (or one image) + `quote` |
| 02 | **What made it hard** | Required | Why was this a design problem, not just screens? | `grid-2col` (4 cards) |
| 03 | **How I worked** | Required | Who did I work with, how were decisions made? | `work-list` |
| 04 | **The journey / model** | Recommended | What structure did I design everything around? | `steps` |
| 05–09 | **Key decisions** (2–5 sections) | Required | What did I decide, and why? | `showcase`, `split`, `order-form-layout`, `feature-grid`, `mobile-row` |
| 10 | **Edge cases / errors** | Strongly recommended | Did I design for when things go wrong? | `states-shot` + `states-captions` |
| 11 | **Mobile** | If relevant | How does it work on a phone? | `mobile-row` |
| 12 | **Outcome** | Required | What happened? | `outcome-grid` |
| – | **Reflection + footer** | Required | What did I learn? Where next? How to contact me? | `footer` |

Numbering: the numbers in the section labels (`01 / Starting point`) follow the order on the page. Renumber them if you remove or add sections.

Aim for **8–13 sections**. Fewer is fine for a smaller project. Don't add sections just to fill the page.

---

## 4. Section by section

### Hero

**Purpose:** someone who reads only this part understands the project.

**Write:**
- **Kicker:** `Case study · Project name`
- **Headline (h1):** the change you made, in one sentence. Pattern: *"From [before] to [after]."* Max about 12 words.
- **Intro:** 1–2 sentences. Your role, the product, and what you designed.
- **Meta row:** Role · Worked with · Timeline · Status · Platform. Keep each value under about 35 characters, or the row wraps.
- **Glance (4 boxes):** Problem · What I did · How I worked · Where it is now. 1–3 sentences each.
- **Hero image:** the best-looking main screen.

```html
<header class="hero">
    <div class="wrap">
        <p class="kicker">Case study · Markets</p>
        <h1>From … to ….</h1>
        <p class="hero-lede">As the only UX designer on the project, I designed …</p>
        <div class="meta-row">
            <div class="meta-item"><p class="label">Role</p><p class="value">…</p></div>
            <div class="meta-item"><p class="label">Worked with</p><p class="value">…</p></div>
            <div class="meta-item"><p class="label">Timeline</p><p class="value">…</p></div>
            <div class="meta-item"><p class="label">Status</p><p class="value">…</p></div>
            <div class="meta-item"><p class="label">Platform</p><p class="value">…</p></div>
        </div>
        <div class="glance">
            <div><h2>Problem</h2><p>…</p></div>
            <div><h2>What I did</h2><p>…</p></div>
            <div><h2>How I worked</h2><p>…</p></div>
            <div><h2>Where it is now</h2><p>…</p></div>
        </div>
        <figure class="hero-mockup">
            <img src="assets/images/hero-mockup.png" alt="Describe what the screen shows." />
        </figure>
    </div>
</header>
```

---

### Every normal section: the same frame

Each section has a **label on the left** and a **heading + short intro on the right**. The content goes below.

```html
<section class="section" id="short-id">
    <div class="wrap">
        <div class="section-grid">
            <p class="section-num">01 / Starting point</p>
            <div>
                <h2>A heading that states the point.</h2>
                <p class="lede">One to three sentences that explain it.</p>
            </div>
        </div>
        <div class="body-copy">
            <!-- building block goes here -->
        </div>
    </div>
</section>
```

**Rules:**
- **Label:** `NN / Short name`, max about 22 characters, so it stays on one line.
- **Heading:** a statement, not a topic. *"Trading starts before the order form."* is better than *"Market discovery."*
- **Intro:** max about 50 words.
- **`id`:** only on sections linked from the top navigation (max 5 links).

---

### 01 · Starting point

**Purpose:** show the "before" so the change is visible.

**Write:** what the product did before, and what was missing. Facts, not blame.

**Use:** `before-after` with two images. If there's no old version, use one `showcase` image or skip the images. Add a `quote` with the key question you asked.

```html
<div class="before-after">
    <figure>
        <p class="tag">Before</p>
        <div class="frame frame--cover"><a class="zoom" href="assets/images/before-state.png" target="_blank" rel="noopener"><img src="assets/images/before-state.png" alt="…" /></a></div>
        <figcaption><strong>Short label</strong>: one line.</figcaption>
    </figure>
    <figure>
        <p class="tag">After</p>
        <div class="frame"><a class="zoom" href="assets/images/after-state.png" target="_blank" rel="noopener"><img src="assets/images/after-state.png" alt="…" /></a></div>
        <figcaption><strong>Short label</strong>: one line.</figcaption>
    </figure>
</div>
```

`frame--cover` fills the frame and cuts the edges. Use it when an image is much wider than the other one. Without it, the whole image shows with empty space around it.

---

### 02 · What made it hard

**Purpose:** show that this was a real design problem.

**Write:** 4 short cards (2 also works). Each one names one tension, such as depth vs. simplicity, risk, rules, old systems, or unusual user setups. 1–2 sentences each.

**Use:** `grid-2col`. Add `grid-2col--compact` for smaller card titles.

```html
<div class="grid-2col">
    <div>
        <p class="card-num">01</p>
        <h3>Short title</h3>
        <p>One or two sentences.</p>
    </div>
    <!-- repeat -->
</div>
```

---

### 03 · How I worked

**Purpose:** senior-level proof. It shows collaboration, decisions, and reviews.

**Write:** 3–5 rows. Good topics:
- how open questions were resolved, and with whom
- how scope was split into phases
- who reviewed or tested the design, and **one concrete thing that changed** because of it
- constraints from compliance, engineering, or the business

**Use:** `work-list`.

```html
<div class="work-list">
    <div>
        <h3>Short title</h3>
        <p>Two to four sentences.</p>
    </div>
    <!-- repeat -->
</div>
```

---

### 04 · The journey or model

**Purpose:** show the structure behind the screens.

**Write:** 3–6 steps, each with a one-word name and a 3–5 word description. Then one sentence on how you used it.

**Use:** `steps`. It is made for 6 steps. For a different number, ask the tool to adjust the column count in the `.steps` rule.

```html
<div class="steps">
    <div><h4>Discover</h4><p class="step-num">01</p><p class="step-desc">Find the right market</p></div>
    <!-- repeat -->
</div>
```

A closing line under the steps (aligned with the headings):

```html
<p class="lede after-steps">Every feature had to answer two questions: <strong>…?</strong> and <strong>…?</strong></p>
```

---

### 05–09 · Key decisions

**Purpose:** the core of the case study. One section per decision.

**Write for each:**
1. What the user needed at that moment
2. What you decided
3. Why, including the trade-off or what you left out

**Choose a building block by what the image needs:**

| Building block | Use when | Example in Advanced Trading |
|---|---|---|
| `showcase` | One wide screenshot that should be big | Market discovery |
| `split` | Image left, explanation right | Trading terms, Review |
| `split` + `dual-shot` | Two screenshots side by side, text right | Trading terms |
| `order-form-layout` + `crop` | A close-up of one part of a big screenshot, with a numbered list | Order form |
| `feature-grid` | 4 short points in a row, no image | Complexity |
| `quote` | A key principle to remember | Several sections |
| `video.media` | A screen recording (scrolling, sticky elements) | Markets: hero, Markets page, asset page |
| `phone-split` | One phone screen left, text right | Markets: Mobile |
| `path-compare` | Before / after steps a user takes | Markets: The path |
| `logic-list` | Rules or conditions in priority order | Markets: Next best action |
| `pill` | A status note, e.g. "designed, not live yet" | Markets: Next best action |

**showcase**
```html
<div class="showcase">
    <a class="zoom" href="assets/images/x.png" target="_blank" rel="noopener"><img src="assets/images/x.png" alt="…" /></a>
    <p class="showcase-caption">Short caption.</p>
</div>
```

**split** (side text with a label, heading, text, and optionally rows or a note)
```html
<div class="split">
    <div class="frame">
        <a class="zoom" href="assets/images/x.png" target="_blank" rel="noopener"><img src="assets/images/x.png" alt="…" /></a>
    </div>
    <div class="side-copy">
        <p class="label">Design decision</p>
        <h3>The decision in one sentence.</h3>
        <p>Why, in two or three sentences.</p>
        <div class="note">
            <h4>Trade-off: …</h4>
            <p>What you gave up, and why it was worth it.</p>
        </div>
    </div>
</div>
```
For two images, use `<div class="frame dual-shot">` with two `<a class="zoom">` inside.

**feature-grid** (the phase tag is optional)
```html
<div class="feature-grid">
    <div>
        <p class="phase">First release</p>
        <h4>Title</h4>
        <p>One or two sentences.</p>
    </div>
    <!-- 4 in total -->
</div>
```

**Crop inside a frame — sizing gotcha.** A crop's image sizing rule (`.frame .crop img`) has to
win over the frame's own `img { width: 100% }` rule. Both have the same CSS specificity, so the crop
rule is placed as late as possible in `styles.css` (right before the Tablet breakpoint) to win by
source order. If a crop ever shows as a blank box instead of the zoomed image, that's almost always
the cause — check that `.frame .crop img` still comes after any new `.xxx .frame img` rule you add,
and never re-add a narrower version of it (e.g. `.before-after .frame .crop img`) elsewhere.

**crop** (showing part of a big screenshot)

A crop shows one area of an image without editing the file. Each crop gets its own class in `styles.css` (section 8), with four numbers from 0 to 1 that mark the area: left, top, right and bottom edge. `--ar` is the width / height of that area in pixels.

```css
.crop--my-panel { --x0: .10; --y0: .20; --x1: .60; --y1: .80; --ar: 700 / 600; }
```
```html
<div class="crop crop--my-panel"><img src="assets/images/x.png" alt="…" /></div>
```
The easiest way: tell the tool *"crop x.png to show only the [panel name] and check it in a screenshot."*

**quote** (wrap each sentence in `<span class="s">` so the quote breaks between sentences)
```html
<blockquote class="quote">
    <p><span class="s">First sentence.</span> <span class="s">Second sentence.</span></p>
</blockquote>
```
Add `quote--after-grid` when the quote comes right after a grid. Inside `side-copy`, use `quote quote--small`. Keep quotes short (max about 12 words). Long quotes can skip the spans.

---

**video** (screen recording; see "Videos" in `AGENTS.md` for converting GIFs)
```html
<div class="showcase">
    <video class="media" autoplay muted loop playsinline disablepictureinpicture disableremoteplayback preload="metadata" poster="assets/images/x-poster.jpg" aria-label="Describe what happens in the recording.">
        <source src="assets/video/x.mp4" type="video/mp4" />
        <source src="assets/video/x.webm" type="video/webm" />
    </video>
</div>
<div class="decision side-copy">
    <p class="label">Design decision</p>
    <h3>The decision in one sentence.</h3>
    <p>Why, in two or three sentences.</p>
</div>
```
Use one recording per idea. If a screenshot already shows the point, skip the recording.

**Wide before/after** (e.g. two tables): `<div class="before-after before-after--wide">`, with a `crop` inside each frame.

Pages with videos also need the small "reduce motion" script at the bottom (copy it from `markets/index.html`).

**path-compare** (use `is-hidden` for a step behind a menu, `is-primary` for the visible main action, `path-or` between alternatives)
```html
<div class="path-compare">
    <div class="path-card">
        <p class="tag">Before</p>
        <div class="path-row">
            <p>From Markets</p>
            <ol class="path-steps"><li>Markets</li><li class="is-hidden">··· menu</li><li>Trade</li></ol>
        </div>
    </div>
    <div class="path-card path-card--after">
        <p class="tag">After</p>
        <div class="path-row">
            <p>From Markets</p>
            <ol class="path-steps"><li>Markets</li><li class="is-primary">Trade</li></ol>
        </div>
    </div>
</div>
```
Keep chip labels short (1–2 words) so a row fits on a phone.

**logic-list**
```html
<ol class="logic-list">
    <li>
        <span class="logic-num">01</span>
        <p class="logic-stage">Hold <span>→</span> Stake</p>
        <p class="logic-when">When this rule applies.</p>
    </li>
</ol>
<p class="logic-note">What happens if several rules match.</p>
```

**Problem / Decision / Why** (`pdw`): the best way to explain a design decision. Use it inside
`side-copy` next to a screenshot, or inside a `decision` block under a full-width image.
Label the decision with a number: `Decision <span class="num">01</span> · Short name`.
```html
<div class="decision side-copy">
    <p class="label">Decision <span class="num">01</span> · Network warning</p>
    <h3>The decision in a few words.</h3>
    <dl class="pdw">
        <div><dt>Problem</dt><dd>What could go wrong for the client.</dd></div>
        <div><dt>Decision</dt><dd>What the design does.</dd></div>
        <div><dt>Why</dt><dd>Why this works better than the alternative.</dd></div>
    </dl>
</div>
```
Before/after of two small crops (e.g. a field with and without a warning): `before-after before-after--strip`.

**steps with 4 items:** use `<div class="steps steps--4">`. **5 items:** use `steps--5`.

---

### 10 · Edge cases and errors

**Purpose:** in serious products, this is what separates senior designers. Show 2–3 cases where things go wrong.

**Write:** for each case: what goes wrong → what the user sees → what they can do next.

**Use:** one image with the states side by side, and captions underneath.

```html
<div class="states-shot">
    <a class="zoom" href="assets/images/failure-states.png" target="_blank" rel="noopener">
        <div class="crop crop--error-states"><img src="assets/images/failure-states.png" alt="…" /></div>
    </a>
</div>
<div class="states-captions">
    <div><h3>Case one</h3><p>…</p></div>
    <div><h3>Case two</h3><p>…</p></div>
    <div><h3>Case three</h3><p>…</p></div>
</div>
```

The caption columns in `.states-captions` match the Advanced Trading image (3 screens of 387px with 77px gaps). **For a new image, ask the tool to measure it and set new column sizes**, so each caption sits under its screen. You can also export the new image with the same layout.

---

### 11 · Mobile

**Purpose:** show the design works on small screens, and how it adapts.

**Write:** what changes on mobile and why. One short caption per screen.

**Use:** `mobile-row` with 3 phone screenshots.

```html
<div class="mobile-row">
    <figure>
        <a class="zoom" href="assets/images/mobile-1.png" target="_blank" rel="noopener"><img src="assets/images/mobile-1.png" alt="…" /></a>
        <figcaption>Short caption.</figcaption>
    </figure>
    <!-- 3 in total -->
</div>
```
Keep the caption **after** the image in the HTML. The CSS shows it above the image.

---

### 12 · Outcome

**Purpose:** what happened.

**Write:**
- **Intro:** status in 1–2 sentences, such as when it went live and what it includes.
- **3 facts:** a short big phrase (max about 15 characters) plus one sentence each.
- **Best:** a real number, such as usage, adoption or time saved.
- **If there is no number:** give honest scope (what shipped, how many states or screens, which platforms).

```html
<div class="outcome-grid">
    <div>
        <p class="big">3 order types</p>
        <p>One sentence.</p>
    </div>
    <!-- 3 in total -->
</div>
```

---

### Reflection and footer

**Write:**
- **Heading:** the main lesson in one or two short sentences. Wrap each sentence in `<span class="s">`.
- **Text:** 1–3 sentences.
- **Next case study link:** points to the next project.
- **Contact:** email and LinkedIn.

```html
<footer class="footer">
    <div class="wrap">
        <p class="kicker">Reflection</p>
        <h2><span class="s">First sentence.</span> <span class="s">Second sentence.</span></h2>
        <p class="lede">…</p>
        <p class="next"><a href="../next-project/">Next case study: Name</a></p>
        <div class="contact">
            <a href="mailto:mchavdarova@gmail.com">mchavdarova@gmail.com</a>
            <a href="https://www.linkedin.com/in/mchavdarova/" target="_blank" rel="noopener">LinkedIn</a>
        </div>
    </div>
</footer>
```

---

## 5. Images

- **Format:** PNG.
- **Desktop screenshots:** 1400–2000px wide.
- **Phone screenshots:** 375px wide (750px is sharper).
- **File names:** lowercase with dashes, describing the content: `order-form.png`, not `Frame 427.png`.
- **Confidentiality:** remove real names, real client data, and real account values. Use made-up names.
- **No placeholder text:** check for "Lorem", "XY", "TBD", and repeated copy before exporting.
- **Numbers must make sense:** amounts, totals, and fees should add up.
- **Clickable:** wrap every screenshot in `<a class="zoom" …>` so it opens full size.
- **Alt text:** describe what is actually on the screen, in one or two sentences. AI screening tools read it.

---

## 6. Writing rules

- Plain, short English. Active voice: "I designed", "the form shows".
- One idea per sentence.
- Say **why**, not only **what**.
- Use real facts only. If you don't know something, leave it out or ask.
- Name roles, not people.
- Avoid buzzwords like "seamless", "delightful", "revolutionary" or "leveraged".
- Words recruiters and AI tools look for, **used only when true**: user research, usability testing, stakeholder alignment, design system, edge cases, handoff, trade-off, iteration, accessibility, metrics.

---

## 7. Update the other files

When a new case study is added:
- **Previous case study:** update its "Next case study" link.
- **`AGENTS.md`:** add the new project's confirmed facts under "Content rules".
- **Home page (`portfolio/index.html`), once it exists:** add a card linking to the new case study.
- **`index.html` of the new page:** update the `<title>`, `meta description` and `og:` tags.

---

## 8. Prompt to use in Cursor or Claude Code

Copy this and fill in the brackets:

```
Create a new case study in portfolio/[folder-name]/ based on advanced-trading.
Follow AGENTS.md and CASE_STUDY_GUIDE.md.

Facts (use only these, don't invent anything):
[paste your notes from step 1]

Images are in [folder-name]/assets/images/:
[list each file and what it shows]

Sections I want:
[list them, e.g. Hero, Starting point, What made it hard, How I worked,
Decision: search, Decision: filters, Errors, Mobile, Outcome, Reflection]

When done:
- check the page at 1440, 1180, 820 and 390px wide
- tell me in plain words what you built, and list anything you weren't sure about
- update the "Next case study" link in advanced-trading
```

---

## 9. Final checklist

**Content**
- [ ] The hero alone explains the project.
- [ ] Every fact is true and confirmed.
- [ ] At least one "what changed because of feedback" example.
- [ ] At least one trade-off or thing left out.
- [ ] The outcome says the status honestly, with a number if possible.

**Images**
- [ ] No real names or client data.
- [ ] No placeholder text.
- [ ] Numbers add up.
- [ ] Alt text matches each image.

**Layout** (check at 1440, 1180, 820 and 390px)
- [ ] No sideways scrolling.
- [ ] Section labels on one line.
- [ ] Quotes break between sentences.
- [ ] Captions sit under the right screens.
- [ ] Nav fits on one line.

**Links**
- [ ] "Next case study" works.
- [ ] Email and LinkedIn work.
- [ ] Every image opens full size.

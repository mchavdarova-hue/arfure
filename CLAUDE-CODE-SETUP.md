# Working on this portfolio with Claude Code

This file is for Magdalena. It explains, in plain steps, how to open the
portfolio in Claude Code, make changes, and put it online. No coding needed.

**Important:** the portfolio is already fully built. You are not building it
from scratch. Claude Code is for editing it, adding new case studies, and
publishing it.

---

## 1. What you need installed (one time)

1. **The portfolio folder** — unzip it somewhere you'll find it again, for
   example your Desktop. Keep the whole folder together; don't move files out of it.
2. **Claude Code** — if you don't have it yet, install the Claude desktop app
   and open the Code tab, or install Claude Code from claude.com/code. Sign in
   with your Anthropic account.
3. That's it. No Node, no build tools, no terminal knowledge. This site is
   plain HTML and CSS, so it just opens in a browser.

---

## 2. Open the portfolio in Claude Code

- Open Claude Code.
- Point it at the **whole `portfolio` folder** (the one with `index.html` and
  `AGENTS.md` inside it), not a single case study folder.
- Claude Code automatically reads `AGENTS.md` and `CLAUDE.md`. Those tell it how
  the site is built and which rules to follow. You don't have to explain anything.

**Do not** open just `markets/` or just `design-system/`. Always open the top
`portfolio` folder, or the shared parts (like the CV and the home page) won't
be visible to the tool.

---

## 3. What you do NOT need to provide

Everything is already inside the folder:

- Your **CV** — already at `assets/files/Magdalena-Linkova-CV.pdf`.
- All **screenshots and videos** — already in each case study's `assets/` folder.
- Your **portrait** and the **case study thumbnails** — already in `assets/images/`.
- The **recommendations** and **about** text — already written into `index.html`.

You only add new files when you build a **new** case study — and then you add
that project's screenshots, nothing else.

---

## 4. How to preview the site

- In Claude Code, ask: *"Open index.html in my browser."* Or just double-click
  `index.html` in the folder. That's the home page; every case study links from it.
- After any change, refresh the browser to see it.

---

## 5. Things you'll actually ask Claude Code to do

Copy and adapt these. Be specific about which page.

**Fix text**
> On the home page, change my intro sentence to: "…"

**Swap an image**
> I've put a new screenshot in markets/assets/images with the same file name.
> Reload the page and check it looks right.

**Update the CV**
> I replaced assets/files/Magdalena-Linkova-CV.pdf with a new version. Confirm
> the download link still works.

**Change the recommendations**
> On the home page, show Denitsa's recommendation in full instead of the short version.

**Check everything still works**
> Check every page at desktop, tablet and phone width. Tell me about any broken
> links, missing images, or text that runs off the screen.

**Add a new case study (e.g. Proof Wallet)**
> Create a new case study in portfolio/proof-wallet/ based on the existing ones.
> Follow AGENTS.md and CASE_STUDY_GUIDE.md. Here are the facts: [paste].
> The screenshots are in proof-wallet/assets/images. Add a card for it on the
> home page and update the "next case study" links.

**Golden rule if a change doesn't show up**
> Is another CSS rule overriding this? Fix the original rule, don't add a new one.
> And apply the same change to every copy of styles.css so they stay identical.

---

## 6. The one rule that keeps the site consistent

Every folder has its **own copy** of `assets/styles.css`, and all copies are
identical. When you change styling, the same change has to go into every copy.
`AGENTS.md` already tells Claude Code to do this, but if you're ever unsure, add
to your request: *"update every copy of styles.css so they're all identical."*

---

## 7. Putting the site online (publishing)

The site is plain files, so it works on any static host. Two easy options:

### Option A — Netlify (drag and drop, no account setup headaches)
1. Go to app.netlify.com and sign up (free).
2. Find "Deploy" / "Add new site" → "Deploy manually."
3. Drag the **whole `portfolio` folder** onto the drop zone.
4. It gives you a live link in seconds, like `your-name.netlify.app`.
5. To use your own domain later, Netlify has a "Domain settings" page.

To update the live site, drag the folder again.

### Option B — GitHub Pages (better if you'll use Claude Code a lot)
Ask Claude Code:
> Help me put this portfolio on GitHub Pages. Walk me through each step, I'm
> not a developer.

It can set up the repository and the Pages settings for you. After that, asking
it to "push my changes" updates the live site.

### After publishing — one small fix
Once you have a real web address, ask Claude Code:
> Update the og:image and og:title tags on every page to use my real domain,
> so link previews work when I share the site.

This makes a proper preview image show up when you paste your link into LinkedIn,
email or a message.

---

## 8. Before you share the link with anyone

Ask Claude Code to run this check:
> Final check before I publish: look at every page at desktop, tablet and phone
> width. Confirm no broken links, no missing images, no sideways scrolling, and
> that the CV downloads. List anything wrong.

Then open it on your own phone once. If it looks right there, it's ready.

---

## 9. What's still optional / open

- **Proof Wallet** — not built yet. Add it as a sixth case study only if it
  shows something new. There's a ready-made prompt for it in section 5 above.
- **Screenshot fixes** — a few screenshots still have placeholder data or small
  typos (noted in `AGENTS.md` under "Known open items"). Re-export from Figma
  with the same file names to swap them in.
- **The 3.6 MB CV** — if you want faster downloads, export a lighter PDF and save
  it over the existing file with the same name.

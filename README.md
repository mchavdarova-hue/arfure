# Magdalena Linkova — Portfolio

## Preview
Open `index.html` in your browser. That's the home page; every case study links from there.

Each folder has its own copy of `assets/styles.css`, and all copies are identical.
If you change the styles, ask the tool to update every copy.

## What's in here
- `index.html` — home page: intro, work, recommendations, about with CV
- `markets/` · `design-system/` · `advanced-trading/` · `security/` · `client-center/` — the five case studies
- `assets/files/Magdalena-Linkova-CV.pdf` — your CV, linked from the home page

## Updating your CV
Replace `assets/files/Magdalena-Linkova-CV.pdf` with the same file name. The links keep working.

## Working with Cursor or Claude Code
Open the whole `portfolio` folder (not just the case study) in Cursor or Claude Code.
Both tools read the instructions in `AGENTS.md` automatically. Those instructions
tell them how the code is organised and which fixes to keep.

Good ways to ask:
- "In the Error states section, make the captions a bit larger."
- "Add a new case study folder called markets, based on advanced-trading."
- "Check the page at desktop, tablet and phone width and tell me what looks off."

If a change doesn't show up, ask the tool:
"Is another CSS rule overriding this? Fix it in the original rule, don't add a new one."

## Adding a new case study
Read `CASE_STUDY_GUIDE.md`. It explains the sections, what to write in each one,
which building blocks to use, and has a ready-made prompt for Cursor or Claude Code.

## Replacing screenshots
Export from Figma with the **same file name** into the case study's `assets/images/` folder.
For animations, ask the tool to convert the GIF into a video (see "Videos" in `AGENTS.md`).
If the new image has a different size or layout, ask the tool to recheck the cropped
images and the error-state captions.

## Still to fix in Figma
See "Known open items" at the end of `AGENTS.md`.

## Before publishing
- Replace real names and client data in screenshots.
- Check the page on your phone.
- When the site is online, change the `og:image` line in `index.html` to the full web
  address of `hero-mockup.png`, so link previews show the image.

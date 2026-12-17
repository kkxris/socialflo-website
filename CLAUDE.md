# SocialFlo website: handoff note

This note carries over the context from the chat where the Corporate Workshops
subpage was built (16 December 2026). Read it before changing anything.

## What this repo is

A static HTML/CSS/JS site for SocialFlo (AI training for corporate teams, based
in Berlin). No build step. Open `index.html` through a local server to preview:

```
python3 -m http.server 8000
```

Opening files straight from a ZIP or with `file://` breaks the pixel icons
(they are CSS masks) and the relative paths.

## The Corporate Workshops subpage

- File: `services/ai-training.html`
- Reached from the main page: "Learn more" under Corporate AI Workshops
- It is a subpage, not a landing page. Keep it focused: less text, more
  clarity, stronger visuals, nothing repeated from the main page.

### Files that belong to the subpage only

| File | Purpose |
|---|---|
| `services/ai-training.html` | The page |
| `css/corporate-base.css` | Copy of the newer site stylesheet (2 Dec draft). Do not edit. |
| `css/corporate.css` | Page styles. Append-only history: later rules override earlier ones, so many early rules are dead. Safe to consolidate, but check the render after. |
| `js/corporate.js` | Site script plus the experts scroll reveal at the end |
| `assets/photos/hero-*.jpg` | Six hero slideshow photos |
| `assets/tools/` | Tool logos shown on the workshop tiles |
| `assets/experts/` | Expert headshots |
| `assets/px/pattern-experts.png` | Faint background pattern in the experts section |
| `assets/ic-*.png` | The nine brand pixel icons |

### Do not touch without asking

`index.html`, `css/styles.css` and `js/main.js` are the shared main site. The
subpage was deliberately built without changing them.

### Sections, in order

1. `#corp-hero`: "Corporate Workshops", subtext, "Book a call", six-photo
   crossfade slideshow (5.5 s each, 33 s loop)
2. `#companies`: logo marquee of 11 companies
3. `#tracks`: six workshop tiles, each a flat brand-colour tile with one brand
   pixel icon and tool logo tags at the top left
4. `#experts`: "Experts who have led our workshops", nine people in a static
   three-column list with round photos; rows reveal on scroll
5. `#proof`: "What participants say", one featured quote plus four cards
6. `#facts`: five practical details (pricing, group size, language, duration,
   format), each with a brand pixel icon
7. `#contact`: enquiry form on a dark background

## Brand rules (from the Figma file "SocialFlo Final Files")

### Colours: use these eight solid colours only, no tints

| Name | Hex |
|---|---|
| Cobalt Blue | `#125dd6` |
| Sky Blue | `#a9defe` |
| Butter Yellow | `#fdf48b` |
| Cornflower Blue | `#5888ea` |
| Prewinkle | `#7d82ef` |
| Deep Espresso | `#261f19` |
| Charcoal Black | `#161616` |
| Cloud White | `#f8fbff` |

No pure black, pure white or grey. Secondary text is Deep Espresso on light
and Sky Blue on dark; hairlines are Sky Blue (Cornflower on cobalt).
Two accepted exceptions: the experts background icons are Cobalt at about 5%
opacity, and the sticky menu bar has a soft shadow.

### Icons

Only the nine brand pixel icons: Build, Test, Iterate, Repeat, Ideating,
Writing, Designing, Scheduling, Publishing (`assets/ic-*.png`, used as CSS
masks through the `.px-icon` class). Do not draw new ones.

### Type

- Headings: Season Mix. Body: Segoe UI Variable.
- Neither font file is in this repo, on purpose. The Season file on hand is a
  trial whose licence forbids public hosting, and Segoe UI is a Microsoft
  system font that is not licensed for web serving.
- The CSS uses Season Mix when it is installed on the visitor's device
  (`@font-face` with `local()` sources) and falls back to Source Serif 4.
  Body text shows Segoe UI on Windows and Inter elsewhere.
- Do not add either font file unless a web licence is supplied.

### Shapes

Square corners everywhere (the base stylesheet forces `border-radius: 0`).
One accepted exception: the round expert photos.

## Content rules set by the team

- Reviews are real quotes from Luma feedback, with full names. Wording is not
  changed; only grammar was corrected.
- The experts section speaks about the past only ("have led"). It must not
  promise who will teach a corporate session.
- No statistics, no generic marketing lines, no brand story on this page.
- Hero and workshop images are workshop photos, not portraits of the founder.

## Where the content came from

- Workshop tool lists: the "About Event" text of events on the Co-Work & Luma
  calendar (`luma.com/co-workand`)
- Expert names, roles and photos: the guest experts strip of the 2 Dec main
  site draft
- Tool logos: files supplied by the team, plus vector marks for Notion and
  Figma

## Open items

1. The contact form is not connected to anything. The button says "Book a
   call" but only shows a status message.
2. Header and footer on the subpage follow the newer design; the main page in
   this repo is the older 30 Nov design, so margins, logo and menu differ.
3. AI Fundamentals card: the text says "Claude Code and GPT-Astra", the tile
   shows Claude, GitHub, Vercel and GPT-6 Astra. Align the wording.
4. Copilot card: the description still mentions Microsoft 365; the Microsoft
   365 tag was removed. There is no Copilot event on Luma to source it from.
5. Workshop tiles show the Claude logo while titles say "Claude Code for …".
6. Footer links for Privacy Policy, Terms of Service and Impressum go nowhere.
   An Impressum is required for a German site.
7. Consent: nine experts and five reviewers are named publicly, and people are
   identifiable in photos.
8. Unused files left in `assets/tools/` (the `.svg` files for GitHub, Vercel,
   Copilot and Microsoft) can be deleted.
9. The repo is not connected to a web host. Merging to `main` updates GitHub
   only; the public site needs a deploy.

## How changes were shipped

Each round of edits went on a branch, was pushed, opened as a pull request and
merged into `main` after the founder approved. Pull requests #1 to #4 are
merged. Before merging, the page was served locally and checked by clicking
through from `index.html`, with no missing files or errors.

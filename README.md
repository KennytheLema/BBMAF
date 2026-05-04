# Black Bear Mutual Aid Fund — Web Application

A multi-page redesign of the Black Bear Mutual Aid Fund (BBMAF) website. 
BBMAF is a mutual aid fund at the University of Maine, founded in 2023, that
redistributes resources to alleviate economic hardship through community
care, not charity.

> **This is a student academic project.** It is not the official BBMAF site
> and is not affiliated with the organization or with UMaine. All content
> referencing BBMAF and UMaine is used for the purposes of the assignment
> only.

---

## Color palette (UMaine institutional)

| Role | Token | Hex |
| --- | --- | --- |
| Primary blue | `$color-maine-blue` | `#003E7E` |
| Deeper blue (hover, footer) | `$color-maine-blue-deep` | `#002855` |
| Sky blue accent | `$color-sky` | `#0091D6` |
| Soft sky | `$color-sky-light` | `#7DBCE0` |
| Forest green | `$color-pine` | `#004A2F` |
| Spirit amber | `$color-amber` | `#F5A623` |
| Off-white background | `$color-bone` | `#f7f8fa` |
| Body text | `$color-charcoal` | `#1a1f2e` |

All combinations used for text on background pass WCAG 2.1 AA contrast.

## Typography

| Use | Family | Weights |
| --- | --- | --- |
| Body / UI | Source Sans 3 | 400, 500, 600, 700 |
| Display headings, editorial accents | Source Serif 4 | 400, 600, 700 |
| Eyebrow labels, technical microcopy | JetBrains Mono | 500, 600 |

Loaded from Google Fonts via `<link>` in each page's `<head>`.

---

## Project structure

```
bbmaf/
├── index.html              ← Home
├── about.html              ← Mission, principles, core organizers, news
├── resources.html          ← Local resources + FAQ
├── request.html            ← Funding request form
├── donate.html             ← Interactive donation widget
├── contact.html            ← General contact form
│
├── src/
│   ├── scss/               ← SCSS source (partials + main entry)
│   │   ├── _variables.scss ← UMaine palette + design tokens
│   │   ├── _mixins.scss    ← responsive, fluid-type, focus-ring, etc.
│   │   ├── _base.scss      ← reset + typography
│   │   ├── _layout.scss    ← header, nav, utility bar, footer
│   │   ├── _components.scss← buttons, cards, profiles, donate widget, forms
│   │   └── main.scss       ← compilation entry
│   └── ts/                 ← TypeScript source (strict mode)
│       ├── utils.ts        ← sanitization, validation, throttle
│       ├── navigation.ts   ← mobile nav (Observer)
│       ├── donate.ts       ← donate widget state + handoff
│       ├── forms.ts        ← generic accessible form validator
│       ├── reveal.ts       ← IntersectionObserver scroll reveals
│       ├── main.ts         ← page-load bootstrap
│       └── tsconfig.json   ← compiler config (strict: true)
│
├── dist/                   ← Compiled output (committed for grading)
│   ├── css/main.css
│   └── js/*.js + *.js.map
│
├── docs/                   ← Project deliverables
│   ├── technical-reflection.md
│   ├── dom-tree-diagram.md
│   ├── wireframes.md
│   ├── accessibility-audit.md
│   ├── ai-disclosure.md
│   ├── permission-note.md
│   └── audit/              ← Screenshots + axe-core results
│
└── README.md               ← this file
```

---

## Adding photos

The original BBMAF site has many photos hosted on the Wix CDN; due to
environment constraints, those photos couldn't be embedded into this build.
Every page that wants a photo has a clearly-marked placeholder with a
suggested filename. To add real images:

1. Drop your PNG/JPG files into `assets/img/` (create the folder if needed).
2. Suggested filenames are noted in HTML comments next to each placeholder.
   Examples:
   - `assets/img/bbmaf-tabling.jpg` — group photo for the home page hero section
   - `assets/img/organizers/tamra.jpg` — Tamra Benson (founder)
   - `assets/img/organizers/mikayla.jpg`, `nicole.jpg`, `clea.jpg`, `catherine.jpg`, `taylor.jpg`, `aurelia.jpg`, `katharine.jpg`
3. Replace each placeholder `<div class="figure__img">` or
   `<div class="profile__photo">` with a real `<img>` tag, e.g.:
   ```html
   <img src="assets/img/organizers/tamra.jpg"
        alt="Portrait of Tamra Benson, BBMAF founder"
        class="profile__photo" />
   ```
4. The CSS already styles `<img>` inside `.profile__photo` and `.figure`
   correctly — no further work needed.

Recommended image specs:
- **Profile photos**: 4:5 portrait, 600×750 px is plenty
- **Hero/section figures**: 16:10 or 16:9, 1200px wide
- Save as JPEG (quality ~80) for photos, PNG only if transparency is needed

---

## How to run locally

The site is fully static — no server-side anything required.

The site uses `<script type="module">`, which most browsers block when
loading from `file://`. Use a static server:

```bash
# Python 3 (built-in)
python3 -m http.server 8080

# OR Node
npx serve .

# OR VS Code Live Server extension
```

Then open `http://localhost:8080`.

---

## How to compile from source

The `dist/` folder is committed so the site works without a build step. To
recompile:

### Prerequisites

```bash
npm install
```

This installs `typescript` and `sass` as dev dependencies.

### Compile TypeScript

```bash
npx tsc --project src/ts/tsconfig.json
```

`tsconfig.json` has `strict: true` and writes output to `dist/js/`.

### Compile SCSS

```bash
# expanded for review
npx sass src/scss/main.scss dist/css/main.css --style=expanded

# OR compressed for production
npx sass src/scss/main.scss dist/css/main.css --style=compressed
```

### Watch mode

```bash
npx tsc --project src/ts/tsconfig.json --watch
npx sass --watch src/scss/main.scss:dist/css/main.css
```

---

## Accessibility audit

`docs/accessibility-audit.md` documents a full audit using **axe-core 4.10.2**
(the same engine that powers WAVE, Lighthouse's accessibility score, and
Microsoft Accessibility Insights).

**Result: 0 violations across all 6 pages.** Screenshots and the raw JSON
results are in `docs/audit/`.

---

## Asset log (attributions)

| Asset | Source | License |
| --- | --- | --- |
| Source Serif 4 | Google Fonts — Adobe Originals | SIL Open Font 1.1 |
| Source Sans 3 | Google Fonts — Adobe Originals | SIL Open Font 1.1 |
| JetBrains Mono | Google Fonts — JetBrains | SIL Open Font 1.1 |
| Color palette | Inspired by umaine.edu institutional identity (Maine Blue + Sky + Pine) | Adapted for academic project |
| Mission language | Adapted from blackbearmutualaid.org public site | Used for academic project; permission noted |
| Spade quote (about.html) | Dean Spade, *Mutual Aid* (Verso, 2020) | Brief excerpt — fair use, academic context |
| Organizer bios | Adapted from blackbearmutualaid.org/aboutus | Used for academic project |
| News links | Maine Campus, Spire Journal, FOX ABC 7 Maine | External links only — no content reproduced |

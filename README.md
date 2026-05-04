# Black Bear Mutual Aid Fund — Web Application

A multi-page redesign of the Black Bear Mutual Aid Fund (BBMAF) website. 
BBMAF is a mutual aid fund at the University of Maine, founded in 2023, that
redistributes resources to alleviate economic hardship through community
care, not charity.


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

## Photos

All of the images were downloaded from the original website and repurposed here to make the website not too different from the original source, as it functions the same.

---

### Live site

The redesigned site is hosted on GitHub Pages:
**https://kennythelema.github.io/BBMAF/**

## Repository

Source code: https://github.com/kennythelema/BBMAF

## How to build the site locally

The site uses HTML, SCSS (compiled to CSS), and TypeScript. The compiled output is committed to `dist/` so the site runs as-is on GitHub Pages, however you can rebuild from source.

### Prerequisites

- [Node.js](https://nodejs.org) v18 or newer (includes npm)


Clone the repo and install the build tools:

```bash
git clone https://github.com/kennythelema/BBMAF.git
cd BBMAF
npm install
```

This installs `sass` and `typescript` as listed in `package.json`.

### Compile SCSS → CSS

```bash
npx sass src/scss/main.scss dist/css/main.css --style=expanded --no-source-map
```

This reads `src/scss/main.scss` and writes the compiled stylesheet to `dist/css/main.css`. Every HTML page links to that one file.


### Compile TypeScript → JS

```bash
npx tsc -p src/ts/tsconfig.json
```

This reads `src/ts/tsconfig.json` and writes the compiled `.js` files to `dist/js/`. The HTML pages load `dist/js/main.js` as a module, which imports the other compiled modules (`navigation.js`, `donate.js`, `forms.js`, `reveal.js`, `utils.js`).

To rebuild automatically as you edit:

```bash
npx tsc -p src/ts/tsconfig.json --watch
```

### Running the site locally

ES modules don't load via the `file://` protocol — you need a local server. The simplest way:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

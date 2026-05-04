# Wireframes & Information Architecture

This document contains low-fidelity wireframes for both desktop and mobile
breakpoints, plus a hyperlink hierarchy map showing how the six pages
connect.

The wireframes were drafted before any HTML was written and used as the
contract for the SCSS layout system. They use ASCII so they can live in
version control next to the code that implements them.

---

## Site map (link hierarchy)

```
                            [ index.html ]
                                  │
        ┌──────────────┬──────────┼──────────┬──────────────┐
        ▼              ▼          ▼          ▼              ▼
 [ about.html ]  [ resources ]  [ request ]  [ donate ]  [ contact ]
        │              │            │           │             │
        │              │            │           │             │
   organizers       FAQ            form        widget        form
   mission       resource list                              + cards
   news links

  External links (open in new tab):
  ├── givebutter.com/blackbearmutualaid
  ├── instagram.com/blackbearmutualaid
  ├── mainecampus.com/2023/04/...
  ├── umaine.edu/spire/2023/04/21/benson/
  ├── youtu.be/EJO69fPBE9s?t=935
  ├── canva.com/.../bbmaf-2025-annual-report
  └── umaine.edu (utility bar + footer)
```

Every internal link is reachable from the global header on every page,
so the maximum click distance between any two pages is **1 hop**.

---

## Desktop wireframe — Home page (~1280 px wide)

```
┌────────────────────────────────────────────────────────────────────┐
│ ▎ University of Maine    blackbearmutualaid@gmail.com  @insta  ▎  │  ← utility bar (dark blue)
├────────────────────────────────────────────────────────────────────┤
│  ┌──┐  Black Bear Mutual Aid                                       │
│  │BB│  SOLIDARITY, NOT CHARITY     Home About Resources Request   │  ← site header
│  └──┘                              Donate Contact                  │     (sticky)
├════════════════════════════════════════════════════════════════════┤
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │  ← hero
│ ░ [ FOUNDED 2023 · UNIVERSITY OF MAINE ]                         ░ │     (deep blue
│ ░                                                                ░ │     gradient,
│ ░  Black Bears building a culture                               ░ │     amber underline
│ ░  of community care.                                            ░ │     on accent
│ ░  ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾                                              ░ │     phrase)
│ ░                                                                ░ │
│ ░  The Black Bear Mutual Aid Fund is led by students,            ░ │
│ ░  faculty, and staff at the University of Maine. We             ░ │
│ ░  redistribute resources to alleviate economic hardship…        ░ │
│ ░                                                                ░ │
│ ░  [ Donate (amber) ]    [ Request Funding (outline) ]          ░ │
│ ░                                                                ░ │
│ ░  ─────────────────────────────────────────────────────         ░ │
│ ░    2023            100%             Every $                    ░ │
│ ░    FOUNDED         COMMUNITY-LED    GOES TO COMMUNITY          ░ │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ ▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭▭ │  ← gradient stripe
│                                                                    │
│  WHO WE ARE                                                        │
│  ─────────                                                         │
│  ## A non-profit by, of, and for the UMaine community.             │
│                                                                    │
│  Lorem ipsum… link →                                               │
│                                                                    │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │ [ photo placeholder — drop bbmaf-tabling.jpg here ]        │    │
│  └────────────────────────────────────────────────────────────┘    │
│                                                                    │
├────────────────────────────────────────────────────────────────────┤
│  ▒▒ section--alt (light gray)                                  ▒▒  │
│  ▒  WAYS WE HELP                                                ▒  │
│  ▒  ────────────                                                ▒  │
│  ▒  ## Three pillars of community care.                         ▒  │
│  ▒                                                              ▒  │
│  ▒  ┌──────┐  ┌──────┐  ┌──────┐                                ▒  │
│  ▒  │ [$]  │  │ [≈]  │  │ [↻]  │  ← icon, blue top border       ▒  │
│  ▒  │      │  │      │  │      │                                ▒  │
│  ▒  │ Allev│  │ Comm │  │ Shift│                                ▒  │
│  ▒  │ Hard │  │ Build│  │ Para │                                ▒  │
│  ▒  │      │  │      │  │      │                                ▒  │
│  ▒  │ link │  │ link │  │ link │                                ▒  │
│  ▒  └──────┘  └──────┘  └──────┘                                ▒  │
├────────────────────────────────────────────────────────────────────┤
│  ▓▓ section--deep (Maine Blue)                                ▓▓   │
│  ▓                                                             ▓   │
│  ▓        GET INVOLVED                                         ▓   │
│  ▓        ## Have disposable dollars?                          ▓   │
│  ▓        Move them where they're needed.                      ▓   │
│  ▓                                                             ▓   │
│  ▓        [ Donate now (amber) ]  [ Request funding (white) ] ▓   │
├────────────────────────────────────────────────────────────────────┤
│  │ Mutual aid projects are a form of political                 │   │  ← pull quote
│  │ participation in which people take responsibility for…      │   │     left blue
│  │ — Dean Spade                                                │   │     border
├────────────────────────────────────────────────────────────────────┤
│ ████████████████████████████████████████████████████████████████   │
│ █  Black Bear         EXPLORE      CONNECT       UMAINE         █  │  ← footer
│ █  Mutual Aid Fund   About         Email         umaine.edu     █  │     (deep navy)
│ █  Solidarity, Not   Resources     Instagram     Black Bear Ex  █  │
│ █  Charity           Request       Contact form  Counseling     █  │
│ █                    Donate                                     █  │
│ █  ─────────────────────────────────────────────────────────    █  │
│ █  © 2026 Black Bear Mutual Aid Fund         Student-built …   █  │
│ ████████████████████████████████████████████████████████████████   │
└────────────────────────────────────────────────────────────────────┘
```

## Desktop wireframe — Donate page (~1280 px)

```
[ utility bar ]
[ site header — sticky, donate is highlighted as current page ]

┌────────────────────────────────────────────────────────────────────┐
│ ░ DONATE  ░                                                       ░│
│ ░ Move disposable dollars                                         ░│  ← hero (compact)
│ ░ into community hands.                                           ░│
│ ░ ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾                                              ░│
│ ░ Every dollar redistributed goes directly to a UMaine            ░│
│ ░ community member…                                               ░│
└────────────────────────────────────────────────────────────────────┘
                                                                       
                          ┌─────────────────────────┐                 
                          │ ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔ │ ← amber stripe   
                          │                         │                 
                          │   Choose your contrib   │                 
                          │   ───────────────────   │                 
                          │                         │                 
                          │  ┌────┐ ┌════╗ ┌────┐  │                 
                          │  │$10 │ ║$25 ║ │$50 │  │ ← amount grid   
                          │  │meal│ ║groc║ │util│  │   (selected =    
                          │  └────┘ ╚════╝ └────┘  │    Maine Blue)   
                          │  ┌────┐ ┌────┐ ┌────┐  │                 
                          │  │$100│ │$250│ │$500│  │                 
                          │  │book│ │rent│ │fund│  │                 
                          │  └────┘ └────┘ └────┘  │                 
                          │                         │                 
                          │  Custom amount          │                 
                          │  ┌──────────────────┐   │                 
                          │  │  $ ___           │   │                 
                          │  └──────────────────┘   │                 
                          │  ↳ hint text            │                 
                          │  ↳ error text (live)    │                 
                          │                         │                 
                          │  ┌─────────────────┐    │                 
                          │  │ YOUR CONTRIB.   │    │ ← deep navy      
                          │  │   $25.00        │    │   total panel    
                          │  └─────────────────┘    │                 
                          │                         │                 
                          │  ┌─────────────────┐    │                 
                          │  │ Continue → GB   │    │ ← primary CTA    
                          │  └─────────────────┘    │                 
                          │  Or go directly to GB.  │                 
                          └─────────────────────────┘                 

[ "Where it goes" — 3-card grid in section--alt ]
[ footer ]
```

## Desktop wireframe — Request page (~1280 px)

```
[ utility bar ]
[ site header — Request is highlighted ]

[ hero --compact: "If you need help, just ask." ]

                ┌─────────────────────────────────────┐
                │  Name [ * ]                         │
                │  ┌───────────────────────────────┐  │
                │  │                               │  │
                │  └───────────────────────────────┘  │
                │  ↳ inline error region              │
                │                                     │
                │  Email [ * ]                        │
                │  ┌───────────────────────────────┐  │
                │  └───────────────────────────────┘  │
                │  We'll only use this to follow up.  │
                │                                     │
                │  UMaine affiliation                 │
                │  ┌───────────────────────────────┐  │
                │  │ Prefer not to say          ▼ │  │
                │  └───────────────────────────────┘  │
                │                                     │
                │  What do you need help with? [ * ]  │
                │  ┌───────────────────────────────┐  │
                │  │                               │  │
                │  │                               │  │
                │  │                               │  │
                │  └───────────────────────────────┘  │
                │  As much or as little as feels      │
                │  right. We don't need a justifica.. │
                │                                     │
                │  Approximate amount needed          │
                │  ┌───────────────────────────────┐  │
                │  └───────────────────────────────┘  │
                │                                     │
                │  Preferred delivery                 │
                │  ┌───────────────────────────────┐  │
                │  │ No preference              ▼ │  │
                │  └───────────────────────────────┘  │
                │                                     │
                │  ┌─────────────────────────────┐    │
                │  │ ☐ This is urgent (48h)      │    │
                │  └─────────────────────────────┘    │
                │                                     │
                │  ┌───────────────────────────────┐  │
                │  │ Submit request                │  │
                │  └───────────────────────────────┘  │
                │  We never share your info…          │
                └─────────────────────────────────────┘

[ footer ]
```

---

## Mobile wireframe — Home (~375 px)

```
┌──────────────────────────┐
│ University of Maine      │  ← utility bar
│ blackbearmutualaid@…     │     wraps
│ @blackbearmutualaid      │
├──────────────────────────┤
│ ┌──┐                      │  ← header
│ │BB│ Black Bear Mut..    │     (toggle
│ └──┘ SOLIDARITY, NOT…    │     hidden
│                  [Menu]  │     until tap)
├──────────────────────────┤
│ ░ FOUNDED 2023 …        ░│  ← hero
│ ░                        ░│
│ ░ Black Bears            ░│
│ ░ building a culture     ░│
│ ░ of community care.    ░│
│ ░                        ░│
│ ░ The Black Bear…       ░│
│ ░                        ░│
│ ░ ┌──────────────┐       ░│
│ ░ │  Donate      │       ░│
│ ░ └──────────────┘       ░│
│ ░ ┌──────────────┐       ░│
│ ░ │  Request F…  │       ░│
│ ░ └──────────────┘       ░│
│ ░ ────────────────────  ░│
│ ░  2023                  ░│
│ ░  FOUNDED               ░│
│ ░  100%                  ░│
│ ░  COMMUNITY-LED         ░│
│ ░  Every $               ░│
│ ░  GOES TO COMMUNITY     ░│
├──────────────────────────┤
│ WHO WE ARE               │
│ ## A non-profit by, of…  │
│ Lorem ipsum…             │
│ Learn more →             │
│                           │
│ [ photo placeholder ]    │
│                           │
├──▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒──┤
│ ▒  WAYS WE HELP          │
│ ▒  ## Three pillars…     │
│ ▒                         │
│ ▒  ┌──────────┐           │
│ ▒  │ [$]      │           │
│ ▒  │ Allev    │           │
│ ▒  │ Hardships│           │
│ ▒  │ link →   │           │
│ ▒  └──────────┘           │
│ ▒  ┌──────────┐           │  ← cards stack
│ ▒  │ [≈]      │           │     vertically
│ ▒  │ Community│           │
│ ▒  │ Building │           │
│ ▒  └──────────┘           │
│ ▒  ┌──────────┐           │
│ ▒  │ [↻]      │           │
│ ▒  │ Shifting │           │
│ ▒  │ Paradigms│           │
│ ▒  └──────────┘           │
├──▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓──┤
│ ▓ Have disposable        │
│ ▓ dollars?               │
│ ▓ ┌──────────────┐       │
│ ▓ │ Donate now   │       │
│ ▓ └──────────────┘       │
│ ▓ ┌──────────────┐       │
│ ▓ │ Request fund │       │
│ ▓ └──────────────┘       │
├──────────────────────────┤
│ │ Mutual aid projects… │ │
│ │ — Dean Spade         │ │
├──────────────────────────┤
│ ████████████████████████│
│ █ Black Bear MAF      █│  ← footer
│ █ EXPLORE             █│     (each col
│ █  About              █│     stacks)
│ █  Resources          █│
│ █  Request            █│
│ █  Donate             █│
│ █ CONNECT             █│
│ █  Email              █│
│ █  Instagram          █│
│ █ UMAINE              █│
│ █  umaine.edu         █│
│ █                     █│
│ █ © 2026 Black Bear…  █│
│ ████████████████████████│
└──────────────────────────┘
```

## Mobile — when "Menu" is tapped

```
┌──────────────────────────┐
│ [ utility bar ]          │
├──────────────────────────┤
│ ┌──┐ Black Bear MA       │
│ └──┘ SOLIDARITY...       │
│                  [Menu]  │  ← aria-expanded="true"
│                           │
│ ┌──────────────────────┐ │
│ │ Home                 │ │
│ │ About                │ │
│ │ Resources            │ │  ← stacked nav
│ │ Request Funding      │ │     full width
│ │ Donate               │ │
│ │ Contact              │ │
│ └──────────────────────┘ │
└──────────────────────────┘

(Tapping again, pressing Escape, or moving focus closes the panel.)
```

---

## Wireframe → implementation mapping

| Wireframe element | SCSS class / module |
| --- | --- |
| Utility bar (dark blue strip) | `.utility-bar` in `_layout.scss` |
| Sticky site header | `.site-header` in `_layout.scss` |
| BB brand mark + name | `.site-header__brand`, `.site-header__brand-mark` |
| Mobile menu toggle | `.site-header__toggle` + `navigation.ts` |
| Primary nav | `.site-nav` in `_layout.scss` |
| Hero with gradient | `.hero` in `_components.scss` |
| Hero accent stripe | `.hero::after` (3-color linear gradient) |
| Pillar cards | `.card-grid` + `.card` in `_components.scss` |
| Section--deep CTA | `.section--deep` in `_components.scss` |
| Pull quote | `.quote` in `_components.scss` |
| Donate widget | `.donate` + `donate.ts` |
| Donate amount grid | `.donate__amounts` + `.donate__amount` |
| Custom amount input | `.field` in `_components.scss` |
| Total display panel | `.donate__total` (deep blue gradient) |
| Form fields | `.field`, `.field__input`, `.field__error` |
| Footer (4 columns) | `.site-footer` in `_layout.scss` |
| Profile cards | `.profile-grid` + `.profile` |
| FAQ accordion | `.faq` (uses native `<details>`) |
| Resource list | `.resource-list` (with pine-green left border) |
| News list | `.news-list` |

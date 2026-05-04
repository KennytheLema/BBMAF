# DOM Tree Diagram

The Document Object Model is a hierarchical **tree data structure**: a
single root node (`<html>`) with parent-child relationships extending down
through every nested element. This page visualizes the DOM tree of the
**donate page** — the most interactive page in the application — and
annotates the role each node plays in the rubric's required behaviors.

A textual tree is used (rather than an image) because it is itself
accessible, version-controllable, and reproducible from the actual HTML
source. Each indentation level is a parent → child step, and siblings sit
at the same indentation. ARIA roles, IDs, and behavior hooks (`data-*`
attributes) are noted in inline comments.

---

## Donate page (`donate.html`) — full hierarchy

```
html [lang="en"]                                    ← root node
├── head                                            ← metadata branch
│   ├── meta[charset]
│   ├── meta[viewport]
│   ├── meta[description]
│   ├── meta[theme-color="#003E7E"]
│   ├── title                                       ← "Donate — BBMAF"
│   ├── link[preconnect → fonts.googleapis.com]
│   ├── link[preconnect → fonts.gstatic.com]
│   ├── link[stylesheet → Google Fonts: Source Serif 4 / Source Sans 3]
│   └── link[stylesheet → dist/css/main.css]
│
└── body                                            ← visible branch
    │
    ├── a.skip-link [href="#main"]                  ← keyboard a11y leaf
    │
    ├── div.utility-bar [role=region]               ← landmark
    │   └── div.utility-bar__inner
    │       ├── a [href="https://umaine.edu"]
    │       ├── a [href="mailto:..."]
    │       └── a [href="https://instagram.com/..."]
    │
    ├── header.site-header [role=banner]            ← landmark
    │   └── div.site-header__inner
    │       ├── a.site-header__brand                ← home link
    │       │   ├── span.site-header__brand-mark    ← "BB" logo
    │       │   └── span.site-header__brand-text
    │       │       ├── span.site-header__brand-name
    │       │       └── span.site-header__brand-tag
    │       │
    │       ├── button.site-header__toggle          ← Observer target
    │       │   [aria-expanded, aria-controls=site-nav]
    │       │   └── #text "Menu"
    │       │
    │       └── nav.site-nav#site-nav [aria-label=Primary]   ← landmark
    │           └── ul.site-nav__list
    │               ├── li → a.site-nav__link [href=index.html]
    │               ├── li → a.site-nav__link [href=about.html]
    │               ├── li → a.site-nav__link [href=resources.html]
    │               ├── li → a.site-nav__link [href=request.html]
    │               ├── li → a.site-nav__link[aria-current=page]
    │               └── li → a.site-nav__link [href=contact.html]
    │
    ├── main#main [tabindex=-1]                     ← landmark, focus target
    │   │                                             from skip-link
    │   │
    │   ├── section.hero.hero--compact [aria-labelledby=donate-title]
    │   │   └── div.hero__inner
    │   │       ├── span.hero__eyebrow              ← "Donate"
    │   │       ├── h1#donate-title                 ← single h1, page title
    │   │       │   ├── #text "Move "
    │   │       │   ├── em                          ← "disposable dollars"
    │   │       │   └── #text " into community hands."
    │   │       └── p.hero__lede                    ← intro copy
    │   │
    │   ├── section.section [aria-labelledby=widget-title]
    │   │   └── div.page.reveal                     ← Observer target
    │   │       │                                     (IntersectionObserver
    │   │       │                                     adds .is-visible)
    │   │       ├── h2.sr-only#widget-title         ← screen-reader only
    │   │       │
    │   │       └── form.donate [data-component=donate]   ← BEHAVIOR ROOT
    │   │           │                                       queried by donate.ts
    │   │           ├── h2.donate__title
    │   │           ├── p.donate__subtitle
    │   │           │
    │   │           ├── div.banner [data-banner, role=alert,
    │   │           │       aria-live=polite, hidden]    ← error feedback target
    │   │           │
    │   │           ├── fieldset
    │   │           │   ├── legend.sr-only          ← "Preset donation amounts"
    │   │           │   └── div.donate__amounts [role=group]
    │   │           │       │
    │   │           │       ├── button.donate__amount [data-amount=10, aria-pressed]
    │   │           │       │   ├── span.donate__amount-label  ← "$10"
    │   │           │       │   └── span.donate__amount-help   ← "a meal"
    │   │           │       │
    │   │           │       ├── button.donate__amount [data-amount=25] ← default
    │   │           │       ├── button.donate__amount [data-amount=50]
    │   │           │       ├── button.donate__amount [data-amount=100]
    │   │           │       ├── button.donate__amount [data-amount=250]
    │   │           │       └── button.donate__amount [data-amount=500]
    │   │           │
    │   │           ├── div.field.donate__custom
    │   │           │   ├── label.field__label[for=donate-custom]
    │   │           │   ├── input#donate-custom [type=number]   ← Observer target
    │   │           │   │     [name, min, max, step, aria-describedby]
    │   │           │   ├── span#donate-custom-hint.field__hint
    │   │           │   └── span#donate-custom-error.field__error
    │   │           │           [role=alert, aria-live=polite]   ← live region
    │   │           │
    │   │           ├── div.donate__total [aria-live=polite]    ← live region
    │   │           │   ├── div.donate__total-label
    │   │           │   └── div.donate__total-value [data-total]
    │   │           │
    │   │           ├── button.btn.btn--primary.btn--lg.btn--full
    │   │           │     [type=button, data-donate-cta]        ← throttled CTA
    │   │           │
    │   │           └── p > a [href=https://givebutter.com/...]  ← fallback link
    │   │
    │   └── section.section.section--alt [aria-labelledby=impact-title]
    │       └── div.page.reveal
    │           ├── header.section__head
    │           │   ├── p.section__kicker
    │           │   ├── h2#impact-title
    │           │   └── p
    │           │
    │           └── div.card-grid
    │               ├── article.card
    │               │   ├── h3.card__title
    │               │   └── p.card__body
    │               ├── article.card { h3, p }
    │               └── article.card { h3, p }
    │
    ├── footer.site-footer [role=contentinfo]                ← landmark
    │   ├── div.site-footer__inner
    │   │   ├── div.site-footer__col (brand block)
    │   │   ├── div.site-footer__col { h3, ul.site-footer__list }
    │   │   ├── div.site-footer__col { h3, ul.site-footer__list }
    │   │   └── div.site-footer__col { h3, ul.site-footer__list }
    │   └── div.site-footer__bottom
    │       ├── span                                          ← copyright
    │       └── span                                          ← tagline
    │
    └── script [type=module, src=dist/js/main.js]             ← entry point
```

---

## Tree-as-data-structure observations

### Root and depth

- The **root** is `<html>`. Every node in the document is reachable from
  it via parent/child traversal.
- **Maximum depth** of the donate page is **9 levels**:
  `html → body → main → section → div.page.reveal → form.donate → fieldset → div.donate__amounts → button.donate__amount → span.donate__amount-label`.
- **Branching factor** is intentionally low at the top of the tree
  (utility bar, header, main, footer) to keep landmarks discoverable
  for screen-reader users.

### Querying the tree

The TypeScript code traverses this tree using two primary access patterns:

1. **`document.querySelector(selector)`** — depth-first traversal,
   returns the first matching node. Used in `utils.ts` as `qs<T>()`.
2. **`document.querySelectorAll(selector)`** — returns *all* matching
   nodes in document order. Used as `qsa<T>()`.

The donate widget's bootstrapping uses both:

```ts
const root           = qs<HTMLElement>("[data-component='donate']");      // 1 node
const amountButtons  = qsa<HTMLButtonElement>("[data-amount]", root);     // 6 nodes
const customInput    = qs<HTMLInputElement>("#donate-custom", root);      // 1 node
const totalEl        = qs<HTMLElement>("[data-total]", root);             // 1 node
```

The second argument scopes the search to a subtree — turning a global
O(n) traversal into a local O(subtree).

### Mutating the tree

When the user clicks an amount button, `donate.ts` walks `amountButtons`
and toggles `aria-pressed` on each. When the custom input changes, the
text content of the `[data-total]` leaf is updated via `textContent`,
and the donate CTA's `disabled` attribute is mutated. **The tree shape
never changes** — only attributes and text content. This means the
IntersectionObserver and the event listeners don't need to be re-bound,
eliminating a whole class of bugs involving stale references.

### Sibling order matters

The skip-link is the **first child** of `<body>`, before the utility bar
and header. This is intentional: tab order follows document order, so
the very first thing a keyboard user encounters is "Skip to main
content."

### Landmark distribution

Five major ARIA landmarks (`region`, `banner`, `navigation`, `main`,
`contentinfo`) are direct or near-direct children of `<body>`. This
gives assistive-tech users a one-key shortcut to any section of the page.

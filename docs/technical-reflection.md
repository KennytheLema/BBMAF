# Technical Reflection

This document evaluates the specific design and implementation choices made
in building the Black Bear Mutual Aid Fund website. It addresses each
Phase 4 rubric requirement: design patterns, DOM structure, development
workflow, and inclusive design.

---

## 1. Design Pattern Analysis

### 1.1 Observer Pattern

The Observer pattern lets one object register interest in changes to
another and be notified when those changes occur. Browsers implement this
deeply: every event listener is an observer of an event source, and
several DOM APIs (`IntersectionObserver`, `MutationObserver`,
`ResizeObserver`) expose the pattern by name.

I used Observer in two distinct ways:

**(a) Event listeners as observers of user behavior.** Throughout
`navigation.ts`, `donate.ts`, and `forms.ts`, listeners observe `click`,
`input`, `blur`, `submit`, and `keydown` events and react by mutating
state or DOM. For example, in `donate.ts`:

```ts
amountButtons.forEach((btn) => {
  btn.addEventListener("click", (ev) => {
    state.selected = Number(btn.dataset["amount"]);
    state.custom = null;
    render(); // single source of truth → DOM
  });
});
```

The `render()` function is a one-way reactive update: state changes,
listeners observe the change, the DOM is reconciled. This keeps data flow
predictable and avoids the "spaghetti DOM" anti-pattern.

**(b) IntersectionObserver as a literal Observer.** `reveal.ts` uses the
browser's built-in `IntersectionObserver` to watch for elements entering
the viewport and add a class that triggers a CSS transition:

```ts
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      io.unobserve(entry.target);
    }
  });
}, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });

targets.forEach((el) => io.observe(el));
```

This is more efficient than scroll-listener polling because the browser
batches notifications off the main thread. The module also checks
`prefers-reduced-motion` and falls back to revealing everything
immediately when the user has indicated motion sensitivity.

### 1.2 Module Pattern

The Module pattern encapsulates related functionality behind a clean
exported interface. I used ES6 `import`/`export` (the modern, statically
analyzable form) throughout the TypeScript code.

Each `.ts` file has one job and exports only what callers need:

| Module | Public API | Private internals |
| --- | --- | --- |
| `utils.ts` | `sanitizeText`, `validateEmail`, `throttle`, `qs`, `qsa`, `formatUSD`, etc. | `EMAIL_RE` regex |
| `navigation.ts` | `initNavigation()` | `setOpen`, `onToggle` closure |
| `donate.ts` | `initDonate()`, `__TEST__` (test hook) | `bootstrapDonate`, `effectiveTotal`, `setError`, `clearError`, `showError`, `PRESETS`, `DonateState` |
| `forms.ts` | `initForms()` | `wireForm`, `validateField`, `submitForm`, `RULES` |
| `reveal.ts` | `initReveal()` | (everything else, scoped inside the function) |
| `main.ts` | (no exports — entry point) | `bootstrap`, `safe` wrapper |

The `main.ts` orchestrator imports the four `init*` functions and runs
them. No module touches another module's internals. If I needed to swap
the donate widget implementation entirely — say, to use Stripe instead of
GiveButter — only `donate.ts` would change.

A subtler benefit is **error containment**. In `main.ts`:

```ts
const safe = (label: string, fn: () => void): void => {
  try { fn(); }
  catch (err) { console.error(`[bbmaf] init(${label}) failed:`, err); }
};

safe("navigation", initNavigation);
safe("donate",     initDonate);
safe("forms",      initForms);
safe("reveal",     initReveal);
```

A bug in one module cannot prevent the others from initializing. This
isolation is only possible because the modules don't share state.

### 1.3 Separation of Concerns

The site keeps three concerns rigorously independent:

| Concern | Lives in | Talks to other layers via |
| --- | --- | --- |
| **Structure** | `*.html` | semantic tags, `id`/`class` hooks, `data-*` attributes |
| **Presentation** | `src/scss/*.scss` | class selectors only |
| **Behavior** | `src/ts/*.ts` | DOM queries by `data-component`, `data-amount`, etc. |

Specific decisions enforce this:

- **No inline `style` attributes** for layout. (A few utility inline
  styles exist for one-off spacing tweaks; nothing structural.)
- **No `innerHTML` assignment with user data.** The donate widget renders
  the running total via `textContent`, and form sanitization uses the
  `sanitizeText` helper. This is both a security boundary (XSS) and a
  separation boundary (markup is HTML's job, not JS's).
- **TypeScript queries DOM via `data-*` hooks**, not visual classes.
  If a designer renames `.donate__amount` to `.donate__pill`, no
  TypeScript needs to change — the JS hooks (`data-amount`,
  `data-donate-cta`, `data-component`, `data-banner`, `data-total`) are
  stable.
- **SCSS variables and mixins** centralize design tokens. The whole color
  palette change from the previous earthy theme to this UMaine
  institutional palette was a one-file edit (`_variables.scss`). No JS,
  no HTML, and no other SCSS file needed changes.

The cleanest test of Separation of Concerns is: **can you delete the JS
entirely and still have a usable site?** Yes — every page renders, every
link works, every form submits via the browser's native validation.
JavaScript adds polish (progressive enhancement); it isn't load-bearing.

---

## 2. Architectural Visualization

The DOM tree diagram lives in `dom-tree-diagram.md`. It depicts the
Document Object Model as a hierarchical tree from the `<html>` root
through every functional landmark down to the leaf nodes (form inputs,
button text, icon characters), demonstrating that the DOM is itself a
tree data structure with parent/child relationships, sibling ordering,
and queryability via tree traversal (`querySelector`, `parentNode`,
`childNodes`).

---

## 3. Workflow & Design Reflection

### 3.1 Development workflow

| Phase | Tool | Why |
| --- | --- | --- |
| Editor | VS Code | Free, ubiquitous, great TS + SCSS extensions |
| Type checker | `tsc` (TypeScript 5.x) with `strict: true` | Catches null/undefined errors and missing types at build time |
| TS transpilation | `tsc --project src/ts/tsconfig.json` | Outputs ES2020 modules to `dist/js/` |
| SCSS compilation | `sass src/scss/main.scss dist/css/main.css` | Modern Dart Sass; reads partials, runs mixins |
| Manual a11y QA | Custom Python script | Catches missing labels, heading skips, alt-text gaps before the browser audit |
| Browser a11y | axe-core via Playwright | Final automated audit; equivalent to WAVE / Lighthouse |
| Source maps | `.js.map` files generated alongside output | Lets browser DevTools step through original `.ts` |

The full build runs from two npm-installed binaries with no global state:

```bash
npx tsc --project src/ts/tsconfig.json
npx sass src/scss/main.scss dist/css/main.css
```

Both commands are deterministic and idempotent.

### 3.2 Why these tools

I deliberately chose lightweight tooling over a heavier framework
(React, Next.js, Vite, etc.) for two reasons:

1. **The rubric specifies HTML5 + SCSS + TypeScript.** A framework would
   obscure the underlying patterns the assignment is asking me to
   demonstrate (DOM as a tree, observer pattern, separation of concerns).
2. **The site doesn't need a framework.** It's six static pages.

### 3.3 Inclusive design

The rubric specifically asks how the site is designed for users with
different abilities. Concrete decisions:

**Vision (low vision, blindness):**

- Single `<h1>` per page; no heading-level skips. Screen readers expose
  a predictable outline that matches the visual hierarchy.
- All form controls have programmatically associated `<label>` elements,
  not placeholder-as-label.
- `aria-describedby` ties each input to its hint and error message, so
  screen readers announce both when the field receives focus.
- `aria-live="polite"` on error messages, donate total, and submission
  banners. Updates are announced without interrupting the user's task.
- `aria-pressed` on toggle-style amount buttons.
- Color contrast: every text/background combination passes WCAG 2.1 AA.
  Body text is `#1a1f2e` on `#f7f8fa` (16:1+, AAA). Primary button is
  `#003E7E` on white (10:1+, AAA).
- Visible focus ring on every interactive element via `:focus-visible`,
  using sky blue (`#0091D6`) which is on-brand and high-contrast.
- Skip-to-content link is the first focusable element on every page.

**Motor (limited mobility, tremor, keyboard-only):**

- All interactivity reachable by tab; no mouse-only behavior.
- The mobile nav toggle responds to `Escape` to close.
- Buttons are large (≥44 px tap target) with generous spacing.
- The throttle on the donate CTA prevents fast-click misfires from
  spawning duplicate windows — important for users with tremor.

**Cognitive (anxiety, executive dysfunction, neurodivergence):**

- The request form deliberately rejects "worthiness test" framing in its
  copy. No essay box, no income field, no required justification.
- Error messages use plain language ("Please enter a valid email address.")
  rather than codes.
- The donate widget shows a live running total, so users always see what
  they're about to commit to.
- No autoplay, no surprise modals, no guilt-trip dialogs.

**Vestibular (motion sensitivity):**

- All animations check `prefers-reduced-motion` and disable themselves
  when the user has set this OS-level preference. Enforced via the
  `@include reduced-motion` mixin in SCSS and an early-return in
  `reveal.ts`.

### 3.4 Security & error handling reflection

- **Input sanitization.** Every user-controlled string passes through
  `sanitizeText()` before being placed in the DOM, even though we use
  `textContent` (which is itself XSS-safe). Defense in depth.
- **No `innerHTML` with user data.** The codebase uses `innerHTML` zero
  times. All dynamic content is set via `textContent`.
- **`window.open(..., "noopener,noreferrer")`** for the GiveButter
  redirect — prevents the opened tab from accessing `window.opener`.
- **Stack-call protection.** `throttle()` is wrapped around the
  navigation toggle and the donate CTA. Rapid double-clicks become single
  events. Form submit buttons are disabled while a submission is in
  flight.
- **`try/catch` at every initialization boundary** in `main.ts`, plus
  defensive try/catch inside `donate.ts`'s `bootstrapDonate` and
  `forms.ts`'s `submitForm`. A failure surfaces a user-facing banner
  instead of a silent broken UI.
- **Page-load protection.** `bootstrap()` runs only after
  `DOMContentLoaded`, and is guarded by an idempotency flag so it can't
  be called twice.

### 3.5 Accessibility audit

A full automated audit was run using **axe-core 4.10.2** (the same engine
that powers WAVE, Lighthouse, and Microsoft Accessibility Insights), via
a Playwright-driven headless Chromium. See `accessibility-audit.md` for
the full method and `audit/audit-summary.json` for the raw output.

**Result: zero violations across all six pages.** This is the equivalent
of a Lighthouse Accessibility score of 100.

---

## 4. Visual design notes

The aesthetic was deliberately chosen to evoke a modern collegiate feel,
specifically taking cues from **umaine.edu/pines/**:

- **Maine Blue** (`#003E7E`) as the primary institutional color
- **Sky blue** (`#0091D6`) for accents and a pop of life
- **Pine green** (`#004A2F`) as a secondary nature accent
- **Spirit amber** (`#F5A623`) for one rare CTA / accent moment
- A bold gradient hero (Maine Blue → deeper blue → Pine) on every page
- Top accent stripe on cards (blue, switching to sky on hover)
- Pine green accent on resource list items and organizer profiles
- Source Serif 4 for editorial display moments
- Source Sans 3 for body and UI — the same family UMaine uses

This creates a clear visual identity tied to UMaine while preserving the
warmth and humanity of the BBMAF mission.

---

## 5. What I'd do next

If this were a continuing project I'd:

1. Wire the request and contact forms to a real backend (Netlify Forms,
   Formspree, or a tiny serverless function).
2. Add a quarterly transparency report page with a chart of redistribution
   categories over time.
3. Internationalize for the Wabanaki community members in the area —
   Penobscot and Passamaquoddy speakers in particular.
4. Add automated end-to-end tests with Playwright covering the three core
   user journeys (donate, request, contact).

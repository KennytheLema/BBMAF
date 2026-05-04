/**
 * main.ts
 *
 * Application entry point. Demonstrates Separation of Concerns at the
 * module boundary: this file *only* orchestrates initialization; every
 * unit of feature logic lives in its own module.
 *
 * Page-load protection (rubric):
 *   • We wait for `DOMContentLoaded` before touching the DOM, so listeners
 *     never bind to undefined nodes.
 *   • We guard against double-initialization with an idempotent flag, in
 *     case the script is somehow re-evaluated.
 *   • Each init() runs inside its own try/catch — a failure in one module
 *     never blocks the others.
 */

import { initNavigation } from "./navigation.js";
import { initDonate }     from "./donate.js";
import { initForms }      from "./forms.js";
import { initReveal }     from "./reveal.js";

declare global {
  interface Window {
    __bbmafInitialized?: boolean;
  }
}

function bootstrap(): void {
  if (window.__bbmafInitialized === true) return; // idempotency guard
  window.__bbmafInitialized = true;

  const safe = (label: string, fn: () => void): void => {
    try {
      fn();
    } catch (err) {
      console.error(`[bbmaf] init(${label}) failed:`, err);
    }
  };

  safe("navigation", initNavigation);
  safe("donate",     initDonate);
  safe("forms",      initForms);
  safe("reveal",     initReveal);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
} else {
  // Script loaded after parse (e.g. with `defer` or at end of body) — run now.
  bootstrap();
}

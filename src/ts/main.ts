/**
 * main.ts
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

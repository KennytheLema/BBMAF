/**
 * donate.ts
 *
 * Interactive donate widget: preset amounts, custom amount input, live total,
 * and a throttled "donate" handoff to the external GiveButter page.
 *
 * Architectural notes:
 *   • Module Pattern   — encapsulates state in a closure; only `initDonate()`
 *     is exported.
 *   • Observer Pattern — `click` and `input` listeners observe the user;
 *     `render()` is a one-way reactive update from state → DOM.
 *   • Strict Typing    — `State` shape is enforced; no `any` anywhere.
 *   • Stack Protection — `handleDonate` is throttled at 1500ms so a fast
 *     double-click can't spawn duplicate window.open calls.
 *   • Sanitization     — custom input is parsed numerically; no string is
 *     ever interpolated into innerHTML. Total is rendered via textContent.
 */

import {
  qs,
  qsa,
  throttle,
  formatUSD,
  validatePositiveNumber,
} from "./utils.js";

// ---------- State shape ------------------------------------------------------

interface DonateState {
  selected: number | null; // dollars
  custom: number | null;   // dollars
}

const PRESETS: readonly number[] = [10, 25, 50, 100, 250, 500] as const;
const EXTERNAL_DONATE_URL = "https://givebutter.com/blackbearmutualaid";

// ---------- Public init ------------------------------------------------------

export function initDonate(): void {
  const root = qs<HTMLElement>("[data-component='donate']");
  if (!root) return; // page doesn't have a widget; no-op

  try {
    bootstrapDonate(root);
  } catch (err) {
    console.error("[donate] init failed:", err);
    showError(root, "We couldn't load the donation form. Please refresh, or use the direct link below.");
  }
}

// ---------- Internals --------------------------------------------------------

function bootstrapDonate(root: HTMLElement): void {
  const amountButtons = qsa<HTMLButtonElement>("[data-amount]", root);
  const customInput   = qs<HTMLInputElement>("#donate-custom", root);
  const customError   = qs<HTMLElement>("#donate-custom-error", root);
  const totalEl       = qs<HTMLElement>("[data-total]", root);
  const ctaBtn        = qs<HTMLButtonElement>("[data-donate-cta]", root);

  if (!totalEl || !ctaBtn || !customInput || !customError) {
    throw new Error("Donate widget DOM is missing required nodes.");
  }

  const state: DonateState = { selected: 25, custom: null };

  // ---- View update (single source of truth → DOM) ----
  const render = (): void => {
    const total = effectiveTotal(state);

    amountButtons.forEach((btn) => {
      const value = Number(btn.dataset["amount"]);
      const active = state.custom === null && state.selected === value;
      btn.setAttribute("aria-pressed", String(active));
    });

    // textContent (NOT innerHTML) — no XSS surface even for unexpected values.
    totalEl.textContent = total > 0 ? formatUSD(total) : "—";
    ctaBtn.disabled = total <= 0;
  };

  // ---- Preset buttons (Observer registration) ----
  amountButtons.forEach((btn) => {
    btn.addEventListener("click", (ev: MouseEvent): void => {
      ev.preventDefault();
      const value = Number(btn.dataset["amount"]);
      if (!Number.isFinite(value) || value <= 0) return;
      state.selected = value;
      state.custom = null;
      customInput.value = "";
      clearError(customInput, customError);
      render();
    });
  });

  // ---- Custom amount input (live validation) ----
  customInput.addEventListener("input", (): void => {
    const raw = customInput.value.trim();
    if (raw === "") {
      state.custom = null;
      clearError(customInput, customError);
      render();
      return;
    }

    const result = validatePositiveNumber(raw, "Custom amount");
    if (!result.valid) {
      state.custom = null;
      setError(customInput, customError, result.message);
      render();
      return;
    }

    clearError(customInput, customError);
    state.custom = Number(raw);
    state.selected = null;
    amountButtons.forEach((b) => b.setAttribute("aria-pressed", "false"));
    render();
  });

  // ---- Donate CTA (throttled to prevent rapid-click duplicate windows) ----
  const handleDonate = throttle((): void => {
    const total = effectiveTotal(state);
    if (total <= 0) return;

    try {
      // window.open with no opener — basic clickjacking defense.
      const win = window.open(EXTERNAL_DONATE_URL, "_blank", "noopener,noreferrer");
      if (!win) {
        showError(root, "Your browser blocked the popup. Please allow popups or use the direct link below.");
      }
    } catch (err) {
      console.error("[donate] CTA handoff failed:", err);
      showError(root, "We couldn't open the donation page. Please use the direct link below.");
    }
  }, 1500);

  ctaBtn.addEventListener("click", (ev: MouseEvent): void => {
    ev.preventDefault();
    handleDonate();
  });

  render();
}

// ---------- Helpers ----------------------------------------------------------

function effectiveTotal(state: DonateState): number {
  if (state.custom !== null && state.custom > 0) return state.custom;
  if (state.selected !== null && state.selected > 0) return state.selected;
  return 0;
}

function setError(input: HTMLInputElement, errEl: HTMLElement, msg: string): void {
  input.setAttribute("aria-invalid", "true");
  errEl.textContent = msg; // textContent, not innerHTML
}

function clearError(input: HTMLInputElement, errEl: HTMLElement): void {
  input.removeAttribute("aria-invalid");
  errEl.textContent = "";
}

function showError(root: HTMLElement, msg: string): void {
  const banner = qs<HTMLElement>("[data-banner]", root);
  if (!banner) return;
  banner.textContent = msg;
  banner.classList.remove("banner--success");
  banner.classList.add("banner--error");
  banner.hidden = false;
}

// Re-export for unit testing; not used at runtime.
export const __TEST__ = { effectiveTotal, PRESETS };

/**
 * utils.ts
 *
 * Cross-cutting utility module. Demonstrates the **Module Pattern** by exporting
 * a focused, reusable API that other modules import. Pure functions + no
 * side effects on import.
 */

// ---------------------------------------------------------------------------
// Input sanitization
// ---------------------------------------------------------------------------

/**
 * Escape HTML special characters to neutralize XSS payloads in user input.
 * We never assign user-controlled strings to `innerHTML`; this helper backs
 * any place we render user text into the DOM via `textContent`.
 */
export function sanitizeText(raw: string): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Trim and collapse internal whitespace runs. */
export function normalizeWhitespace(raw: string): string {
  return raw.trim().replace(/\s+/g, " ");
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

export interface ValidationResult {
  readonly valid: boolean;
  readonly message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value: string): ValidationResult {
  const v = value.trim();
  if (v.length === 0)  return { valid: false, message: "Email is required." };
  if (v.length > 254)  return { valid: false, message: "Email is too long." };
  if (!EMAIL_RE.test(v)) return { valid: false, message: "Please enter a valid email address." };
  return { valid: true, message: "" };
}

export function validateRequired(value: string, fieldName: string): ValidationResult {
  const v = value.trim();
  if (v.length === 0) return { valid: false, message: `${fieldName} is required.` };
  if (v.length > 2000) return { valid: false, message: `${fieldName} is too long (2000 char max).` };
  return { valid: true, message: "" };
}

export function validatePositiveNumber(value: string, fieldName: string): ValidationResult {
  const v = value.trim();
  if (v.length === 0) return { valid: false, message: `${fieldName} is required.` };
  const n = Number(v);
  if (!Number.isFinite(n))  return { valid: false, message: `${fieldName} must be a number.` };
  if (n <= 0)               return { valid: false, message: `${fieldName} must be greater than zero.` };
  if (n > 1_000_000)        return { valid: false, message: `${fieldName} is too large.` };
  return { valid: true, message: "" };
}

// ---------------------------------------------------------------------------
// Stack-call protection (rubric: "limit ability to create multiple stack
// calls — too many clicks on a button"). Returned function ignores
// invocations that occur within `wait` ms of the previous accepted call.
// ---------------------------------------------------------------------------

export function throttle<TArgs extends readonly unknown[]>(
  fn: (...args: TArgs) => void,
  wait: number
): (...args: TArgs) => void {
  let lastCall = 0;
  return (...args: TArgs): void => {
    const now = Date.now();
    if (now - lastCall < wait) return;
    lastCall = now;
    fn(...args);
  };
}

/** Debounce: wait for `delay` of quiet before firing. Useful for live input. */
export function debounce<TArgs extends readonly unknown[]>(
  fn: (...args: TArgs) => void,
  delay: number
): (...args: TArgs) => void {
  let timer: number | null = null;
  return (...args: TArgs): void => {
    if (timer !== null) window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  };
}

// ---------------------------------------------------------------------------
// Safe DOM helpers — typed and null-checked, so callers can't assume an
// element exists. These centralize the casts so component code stays clean.
// ---------------------------------------------------------------------------

export function qs<T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document
): T | null {
  return root.querySelector<T>(selector);
}

export function qsa<T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document
): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

/** Format a number as USD currency without the user's locale shifting things. */
export function formatUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
}

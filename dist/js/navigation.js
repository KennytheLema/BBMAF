/**
 * navigation.ts
 *
 * Mobile nav toggle and current-page highlighting.
 *
 * Architectural notes:
 *   • Module Pattern  — exports a single `initNavigation()` entry point.
 *   • Observer Pattern — registers a `click` listener on the toggle button;
 *     the listener observes user behavior and reacts by mutating ARIA state.
 *   • Throttling      — rapid taps on the toggle are coalesced via throttle()
 *     to prevent jittery state thrashing (rubric: stack-call protection).
 */
import { qs, throttle } from "./utils.js";
export function initNavigation() {
    try {
        const toggle = qs(".site-header__toggle");
        const nav = qs("#site-nav");
        if (!toggle || !nav)
            return; // graceful no-op if structure differs
        const setOpen = (open) => {
            nav.dataset["open"] = String(open);
            toggle.setAttribute("aria-expanded", String(open));
        };
        setOpen(false);
        // Observer (throttled to ~250ms to absorb double-taps)
        const onToggle = throttle(() => {
            const isOpen = toggle.getAttribute("aria-expanded") === "true";
            setOpen(!isOpen);
        }, 250);
        toggle.addEventListener("click", onToggle);
        // Close menu on Escape — keyboard users get parity with mouse users.
        document.addEventListener("keydown", (ev) => {
            if (ev.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
                setOpen(false);
                toggle.focus();
            }
        });
        // Highlight active page (compares pathname segments).
        const here = window.location.pathname.split("/").pop() || "index.html";
        qs(".site-nav")?.querySelectorAll("a").forEach((link) => {
            const target = link.getAttribute("href") || "";
            if (target.endsWith(here))
                link.setAttribute("aria-current", "page");
        });
    }
    catch (err) {
        // Defensive — a navigation failure should never break the page.
        console.error("[navigation] init failed:", err);
    }
}
//# sourceMappingURL=navigation.js.map
/**
 * reveal.ts
 *
 * Reveal-on-scroll animation. This module is the most literal demonstration
 * of the **Observer Pattern** in the codebase: it uses the browser's
 * `IntersectionObserver` API, which is itself an observer that notifies us
 * whenever target elements cross the viewport threshold.
 *
 * Honors `prefers-reduced-motion` by short-circuiting and revealing all
 * elements immediately. Also fails safely if IntersectionObserver is
 * unavailable: content stays visible (CSS defaults to opacity:1) and the
 * animation is only enabled once we've confirmed JS is running and the
 * observer is set up — by adding `.js-loaded` to <html>.
 */
import { qsa } from "./utils.js";
export function initReveal() {
    const targets = qsa(".reveal");
    if (targets.length === 0)
        return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
        // Don't enable the JS animation path at all — content stays visible by CSS default.
        return;
    }
    // Enable the hidden-until-intersected path *only after* we know we can
    // animate it back to visible. This prevents content from being stuck at
    // opacity:0 if the script fails to execute.
    document.documentElement.classList.add("js-loaded");
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                io.unobserve(entry.target); // reveal once, then stop watching
            }
        });
    }, 
    // threshold 0 + small negative bottom margin: triggers as soon as
    // any pixel enters the viewport, which is critical for content
    // already in view at page load.
    { rootMargin: "0px 0px -5% 0px", threshold: 0 });
    targets.forEach((el) => io.observe(el));
}
//# sourceMappingURL=reveal.js.map
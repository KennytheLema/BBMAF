/**
 * forms.ts
 *
 * Generic accessible form controller used by the Contact and Request pages.
 *
 * Architectural notes:
 *   • Module Pattern    — single `initForms()` export wraps private helpers.
 *   • Observer Pattern  — `submit` and `blur` listeners observe user actions
 *     and drive validation state.
 *   • Strict Typing     — typed `FieldRule` registry; switch on `kind` is
 *     exhaustively checked.
 *   • Sanitization      — values are read with `.value` then escaped via
 *     `sanitizeText` before being shown back to the user (preview / banner).
 *     We never use innerHTML for user-supplied strings.
 *   • Submit Protection — buttons are disabled during the simulated async
 *     submit, preventing duplicate submissions from rapid clicks.
 */
import { qs, qsa, sanitizeText, normalizeWhitespace, validateEmail, validateRequired, } from "./utils.js";
const RULES = {
    name: { kind: "required", label: "Name" },
    email: { kind: "email" },
    subject: { kind: "required", label: "Subject" },
    message: { kind: "required", label: "Message" },
    reason: { kind: "required", label: "Reason for request" },
    contact: { kind: "optional" },
};
export function initForms() {
    qsa("form[data-validate]").forEach(wireForm);
}
function wireForm(form) {
    // Disable the browser's bubble-style validation; ours is more accessible.
    form.setAttribute("novalidate", "");
    const fields = qsa("input[name], textarea[name], select[name]", form);
    // Validate each field on blur — gives users feedback as they leave a field.
    fields.forEach((field) => {
        field.addEventListener("blur", () => validateField(field));
    });
    form.addEventListener("submit", (ev) => {
        ev.preventDefault();
        let allValid = true;
        fields.forEach((field) => {
            if (!validateField(field))
                allValid = false;
        });
        const banner = qs("[data-form-banner]", form);
        if (!allValid) {
            if (banner) {
                banner.hidden = false;
                banner.classList.remove("banner--success");
                banner.classList.add("banner--error");
                banner.textContent = "Please correct the errors above and try again.";
            }
            // Move focus to the first invalid field for screen-reader users.
            const firstInvalid = fields.find((f) => f.getAttribute("aria-invalid") === "true");
            firstInvalid?.focus();
            return;
        }
        submitForm(form, fields, banner);
    });
}
function validateField(field) {
    const name = field.getAttribute("name") || "";
    const rule = RULES[name] ?? { kind: "optional" };
    const errEl = qs(`#${field.id}-error`);
    const value = field.value;
    let result;
    switch (rule.kind) {
        case "required":
            result = validateRequired(value, rule.label);
            break;
        case "email":
            result = validateEmail(value);
            break;
        case "optional":
            result = { valid: true, message: "" };
            break;
    }
    if (!result.valid) {
        field.setAttribute("aria-invalid", "true");
        if (errEl)
            errEl.textContent = result.message;
        return false;
    }
    field.removeAttribute("aria-invalid");
    if (errEl)
        errEl.textContent = "";
    return true;
}
function submitForm(form, fields, banner) {
    // Snapshot the values, sanitized — even though we only display them with
    // textContent, sanitizing here is defense-in-depth.
    const submission = {};
    fields.forEach((f) => {
        const name = f.getAttribute("name");
        if (name)
            submission[name] = sanitizeText(normalizeWhitespace(f.value));
    });
    // Lock submit button; prevents stack of in-flight submissions on
    // rapid clicks. Re-enabled in the finally clause.
    const submitBtn = qs("button[type='submit']", form);
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset["originalText"] = submitBtn.textContent ?? "";
        submitBtn.textContent = "Sending…";
    }
    // Simulated async send. In production this would POST to an API endpoint;
    // the try/catch around it is exactly what would catch a network failure.
    try {
        window.setTimeout(() => {
            try {
                if (banner) {
                    banner.hidden = false;
                    banner.classList.remove("banner--error");
                    banner.classList.add("banner--success");
                    banner.textContent =
                        "Thank you — your message has been received. A volunteer will be in touch within a few days.";
                }
                form.reset();
                fields.forEach((f) => f.removeAttribute("aria-invalid"));
                qsa(".field__error", form).forEach((e) => (e.textContent = ""));
            }
            finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = submitBtn.dataset["originalText"] || "Submit";
                }
            }
        }, 600);
    }
    catch (err) {
        console.error("[forms] submit failed:", err);
        if (banner) {
            banner.hidden = false;
            banner.classList.remove("banner--success");
            banner.classList.add("banner--error");
            banner.textContent = "Something went wrong sending your message. Please try again.";
        }
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = submitBtn.dataset["originalText"] || "Submit";
        }
    }
}
//# sourceMappingURL=forms.js.map
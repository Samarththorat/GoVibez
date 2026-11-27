/* ============================================================
   GoVibez - Validation Helpers (reusable, beginner-friendly)
   ============================================================ */

const Validator = {

    isRequired: function (value) {
        return value !== undefined && value !== null && String(value).trim() !== "";
    },

    isEmail: function (value) {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return pattern.test(String(value).trim());
    },

    isMobile: function (value) {
        // Accepts 10-digit Indian mobile numbers (optionally with +91 / 0 prefix)
        const cleaned = String(value).replace(/[\s\-]/g, "");
        const pattern = /^(\+91|91|0)?[6-9]\d{9}$/;
        return pattern.test(cleaned);
    },

    minLength: function (value, min) {
        return String(value).length >= min;
    },

    isDateFuture: function (value) {
        if (!this.isRequired(value)) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const chosen = new Date(value);
        return chosen >= today;
    },

    isNumber: function (value) {
        return !isNaN(Number(value)) && Number(value) > 0;
    }
};

/*
 * Attach live "invalid" styling to a form field.
 * field: the input element, valid: boolean
 */
function setFieldValidity(field, valid) {
    field.classList.toggle("is-invalid", !valid);
    field.classList.toggle("is-valid", valid);
    return valid;
}

/*
 * Show or hide the invalid-feedback message of a field.
 */
function showFieldError(field, message) {
    let feedback = field.parentElement.querySelector(".invalid-feedback");
    if (!feedback) {
        feedback = document.createElement("div");
        feedback.className = "invalid-feedback";
        field.parentElement.appendChild(feedback);
    }
    feedback.textContent = message;
    feedback.style.display = "block";
    field.classList.add("is-invalid");
}

function clearFieldError(field) {
    field.classList.remove("is-invalid");
    field.classList.remove("is-valid");
    const feedback = field.parentElement.querySelector(".invalid-feedback");
    if (feedback) feedback.style.display = "none";
}

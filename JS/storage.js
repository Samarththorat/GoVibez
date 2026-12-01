/* ============================================================
   GoVibez - LocalStorage utility
   Safe JSON get/set with fallback. Keeps existing cc_* keys.
   ============================================================ */

const Store = {
    /* Read a JSON value; returns fallback on missing key or parse error */
    get: function (key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (raw === null) return fallback;
            return JSON.parse(raw);
        } catch (err) {
            return fallback;
        }
    },

    /* Write a JSON value; silently ignores quota/serialization errors */
    set: function (key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (err) {
            return false;
        }
    },

    /* Read a plain (non-JSON) string value */
    getRaw: function (key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? (fallback || null) : raw;
        } catch (err) {
            return fallback || null;
        }
    },

    /* Write a plain string value */
    setRaw: function (key, value) {
        try {
            localStorage.setItem(key, String(value));
            return true;
        } catch (err) {
            return false;
        }
    },

    remove: function (key) {
        try {
            localStorage.removeItem(key);
        } catch (err) { /* ignore */ }
    }
};

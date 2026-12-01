/* ============================================================
   GoVibez - Dark / Light Theme
   Persists choice in LocalStorage (key: cc_theme)
   ============================================================ */

const Theme = {
    KEY: "cc_theme",

    init: function () {
        const saved = Store.getRaw(this.KEY);
        const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        const theme = saved || (prefersDark ? "dark" : "light");
        this.set(theme);
    },

    set: function (theme) {
        document.documentElement.setAttribute("data-theme", theme);
        Store.setRaw(this.KEY, theme);
        this.updateIcons(theme);
    },

    toggle: function () {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        this.set(current === "dark" ? "light" : "dark");
    },

    updateIcons: function (theme) {
        document.querySelectorAll("[data-theme-toggle] i").forEach(function (icon) {
            icon.classList.toggle("fa-moon", theme === "light");
            icon.classList.toggle("fa-sun", theme === "dark");
        });
    },

    bind: function () {
        document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
            btn.addEventListener("click", function () { Theme.toggle(); });
        });
    }
};

document.addEventListener("DOMContentLoaded", function () {
    Theme.init();
    Theme.bind();
});

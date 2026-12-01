/* ============================================================
   GoVibez - Listing filters, sorting & load-more
   Used by destination.html and packages.html
   ============================================================ */

const Listing = {
    DEST_PAGE_SIZE: 6,
    PKG_PAGE_SIZE: 6,

    /* ---------------- Destinations ---------------- */
    destState: {
        grid: null, search: null, state: null, category: null,
        budget: null, rating: null, season: null, sort: null,
        view: "grid", visible: 0, filtered: []
    },

    initDestinations: function () {
        const s = this.destState;
        s.grid = document.getElementById("destinationGrid");
        if (!s.grid || typeof DESTINATIONS === "undefined") return;

        s.search = document.getElementById("destinationSearch");
        s.state = document.getElementById("stateFilter");
        s.category = document.getElementById("categoryFilter");
        s.budget = document.getElementById("budgetFilter");
        s.rating = document.getElementById("ratingFilter");
        s.season = document.getElementById("seasonFilter");
        s.sort = document.getElementById("sortSelect");
        s.loadMoreBtn = document.getElementById("loadMoreBtn");
        s.emptyMsg = document.getElementById("destinationEmpty");
        s.countEl = document.getElementById("resultCount");
        s.viewToggle = document.getElementById("viewToggle");

        // populate state filter options
        const states = [...new Set(DESTINATIONS.map(function (d) { return d.state; }))].sort();
        states.forEach(function (st) {
            const opt = document.createElement("option");
            opt.value = st; opt.textContent = st;
            s.state.appendChild(opt);
        });

        // populate category filter
        const cats = {
            beach: "Beaches", mountain: "Mountains", heritage: "Heritage",
            adventure: "Adventure", nature: "Nature", spiritual: "Spiritual"
        };
        Object.keys(cats).forEach(function (c) {
            const opt = document.createElement("option");
            opt.value = c; opt.textContent = cats[c];
            s.category.appendChild(opt);
        });

        // restore saved view preference
        const savedView = Store.getRaw("cc_dest_view");
        if (savedView === "list" || savedView === "grid") s.view = savedView;
        this.applyView();

        const params = new URLSearchParams(window.location.search);
        if (s.search && params.get("search")) s.search.value = params.get("search");
        if (params.get("category") && s.category) s.category.value = params.get("category");
        if (params.get("state") && s.state) s.state.value = params.get("state");
        if (params.get("budget") && s.budget) s.budget.value = params.get("budget");
        if (params.get("rating") && s.rating) s.rating.value = params.get("rating");
        if (params.get("season") && s.season) s.season.value = params.get("season");

        const refresh = function () { Listing.renderDestinations(); };
        ["search", "state", "category", "budget", "rating", "season", "sort"].forEach(function (key) {
            const el = s[key];
            if (el) el.addEventListener(el.tagName === "INPUT" ? "input" : "change", refresh);
        });
        s.loadMoreBtn && s.loadMoreBtn.addEventListener("click", function () { Listing.loadMoreDestinations(); });
        const clearBtn = document.getElementById("clearFiltersBtn");
        if (clearBtn) clearBtn.addEventListener("click", function () { Listing.clearFilters(); });
        if (s.viewToggle) {
            s.viewToggle.querySelectorAll("[data-view]").forEach(function (btn) {
                btn.addEventListener("click", function () { Listing.setView(btn.getAttribute("data-view")); });
            });
        }

        this.renderDestinations();
    },

    setView: function (view) {
        this.destState.view = view;
        Store.setRaw("cc_dest_view", view);
        this.applyView();
        this.renderDestinations();
    },

    applyView: function () {
        const s = this.destState;
        const isList = s.view === "list";
        if (s.grid) s.grid.classList.toggle("dest-grid-view", !isList);
        if (s.viewToggle) {
            s.viewToggle.querySelectorAll("[data-view]").forEach(function (btn) {
                btn.classList.toggle("active", btn.getAttribute("data-view") === s.view);
            });
        }
    },

    filterDestinations: function () {
        const s = this.destState;
        const q = (s.search ? s.search.value : "").toLowerCase().trim();
        const st = s.state ? s.state.value : "";
        const cat = s.category ? s.category.value : "";
        const budget = s.budget ? s.budget.value : "all";
        const rating = s.rating ? parseFloat(s.rating.value) : 0;
        const season = s.season ? s.season.value : "";

        return DESTINATIONS.filter(function (d) {
            const matchQ = !q || d.name.toLowerCase().includes(q) ||
                          d.state.toLowerCase().includes(q) ||
                          (d.attractions || []).some(function (a) { return a.toLowerCase().includes(q); });
            const matchSt = !st || d.state === st;
            const matchCat = !cat || d.category === cat;
            let matchBudget = true;
            if (budget === "under8k") matchBudget = d.startingPrice < 8000;
            else if (budget === "8k-12k") matchBudget = d.startingPrice >= 8000 && d.startingPrice <= 12000;
            else if (budget === "12k-18k") matchBudget = d.startingPrice > 12000 && d.startingPrice <= 18000;
            else if (budget === "above18k") matchBudget = d.startingPrice > 18000;
            const matchRating = !rating || d.rating >= rating;
            const matchSeason = !season || (d.seasons || []).indexOf(season) > -1;
            return matchQ && matchSt && matchCat && matchBudget && matchRating && matchSeason;
        });
    },

    sortDestinations: function (list) {
        const s = this.destState;
        const mode = s.sort ? s.sort.value : "popular";
        const sorted = list.slice();
        if (mode === "rating") sorted.sort(function (a, b) { return b.rating - a.rating; });
        else if (mode === "priceLow") sorted.sort(function (a, b) { return a.startingPrice - b.startingPrice; });
        else if (mode === "priceHigh") sorted.sort(function (a, b) { return b.startingPrice - a.startingPrice; });
        else sorted.sort(function (a, b) { return b.popularity - a.popularity; });
        return sorted;
    },

    renderDestinations: function () {
        const s = this.destState;
        if (!s.grid) return;
        s.filtered = this.sortDestinations(this.filterDestinations());
        s.visible = Math.min(this.DEST_PAGE_SIZE, s.filtered.length);
        this.paintDestinations();
    },

    paintDestinations: function () {
        const s = this.destState;
        const shown = s.filtered.slice(0, s.visible);
        s.grid.innerHTML = "";
        const cardFn = s.view === "list" && typeof destinationListCardHtml === "function"
            ? destinationListCardHtml : destinationCardHtml;
        shown.forEach(function (d) { s.grid.insertAdjacentHTML("beforeend", cardFn(d)); });
        if (window.syncWishlistButtons) syncWishlistButtons();

        if (s.emptyMsg) s.emptyMsg.style.display = s.filtered.length ? "none" : "block";
        if (s.countEl) s.countEl.textContent = s.filtered.length + " destination" + (s.filtered.length === 1 ? "" : "s") + " found";
        if (s.loadMoreBtn) {
            s.loadMoreBtn.style.display = s.visible < s.filtered.length ? "inline-block" : "none";
            const remaining = s.filtered.length - s.visible;
            s.loadMoreBtn.innerHTML = '<i class="fa-solid fa-chevron-down me-1"></i>Load More (' + remaining + ' left)';
        }
    },

    clearFilters: function () {
        const s = this.destState;
        ["search", "state", "category", "budget", "rating", "season"].forEach(function (key) {
            const el = s[key];
            if (!el) return;
            el.value = el.tagName === "SELECT" ? el.options[0].value : "";
        });
        if (s.sort) s.sort.value = "popular";
        this.renderDestinations();
    },

    loadMoreDestinations: function () {
        const s = this.destState;
        s.visible = Math.min(s.visible + this.DEST_PAGE_SIZE, s.filtered.length);
        this.paintDestinations();
    },

    /* ---------------- Packages ---------------- */
    pkgState: {
        grid: null, search: null, price: null, duration: null,
        rating: null, sort: null, filtered: []
    },

    initPackages: function () {
        const s = this.pkgState;
        s.grid = document.getElementById("packageGrid");
        if (!s.grid || typeof PACKAGES === "undefined") return;

        s.search = document.getElementById("packageSearch");
        s.price = document.getElementById("priceFilter");
        s.duration = document.getElementById("durationFilter");
        s.rating = document.getElementById("ratingFilter");
        s.sort = document.getElementById("packageSort");
        s.emptyMsg = document.getElementById("packageEmpty");
        s.countEl = document.getElementById("packageCount");

        const onChange = function () { Listing.renderPackages(); };
        if (s.search) s.search.addEventListener("input", onChange);
        if (s.price) s.price.addEventListener("change", onChange);
        if (s.duration) s.duration.addEventListener("change", onChange);
        if (s.rating) s.rating.addEventListener("change", onChange);
        if (s.sort) s.sort.addEventListener("change", onChange);

        // Compare button + modal confirm
        const compareBar = document.getElementById("compareBar");
        const compareBtn = document.getElementById("compareBtn");
        if (compareBtn && compareBar) {
            compareBtn.addEventListener("click", function () {
                const ids = Comparison.getSelected();
                if (ids.length < 2) { showToast("Select at least 2 packages to compare.", "warning"); return; }
                Comparison.showModal(ids);
            });
        }

        this.renderPackages();
    },

    filterPackages: function () {
        const s = this.pkgState;
        const q = (s.search ? s.search.value : "").toLowerCase().trim();
        const price = s.price ? s.price.value : "all";
        const dur = s.duration ? s.duration.value : "all";
        const rating = s.rating ? parseFloat(s.rating.value) : 0;

        return PACKAGES.filter(function (p) {
            const matchQ = !q || p.name.toLowerCase().includes(q) ||
                          p.destination.toLowerCase().includes(q);
            let matchPrice = true;
            if (price === "under10k") matchPrice = p.price < 10000;
            else if (price === "10k-15k") matchPrice = p.price >= 10000 && p.price <= 15000;
            else if (price === "15k-20k") matchPrice = p.price > 15000 && p.price <= 20000;
            else if (price === "above20k") matchPrice = p.price > 20000;
            const matchDur = !dur || String(p.durationDays) === dur;
            const matchRating = !rating || p.rating >= rating;
            return matchQ && matchPrice && matchDur && matchRating;
        });
    },

    sortPackages: function (list) {
        const s = this.pkgState;
        const mode = s.sort ? s.sort.value : "popular";
        const sorted = list.slice();
        if (mode === "priceLow") sorted.sort(function (a, b) { return a.price - b.price; });
        else if (mode === "priceHigh") sorted.sort(function (a, b) { return b.price - a.price; });
        else if (mode === "rating") sorted.sort(function (a, b) { return b.rating - a.rating; });
        else if (mode === "discount") sorted.sort(function (a, b) { return b.discount - a.discount; });
        else sorted.sort(function (a, b) { return b.ratingCount - a.ratingCount; });
        return sorted;
    },

    renderPackages: function () {
        const s = this.pkgState;
        if (!s.grid) return;
        s.filtered = this.sortPackages(this.filterPackages());
        s.grid.innerHTML = "";
        s.filtered.forEach(function (p) { s.grid.insertAdjacentHTML("beforeend", packageCardHtml(p)); });
        if (window.syncWishlistButtons) syncWishlistButtons();
        Comparison.refreshCompareBar();

        if (s.emptyMsg) s.emptyMsg.style.display = s.filtered.length ? "none" : "block";
        if (s.countEl) s.countEl.textContent = s.filtered.length + " package" + (s.filtered.length === 1 ? "" : "s") + " found";
    }
};

document.addEventListener("DOMContentLoaded", function () {
    Listing.initDestinations();
    Listing.initPackages();
});

/* ============================================================
   GoVibez - Wishlist System (LocalStorage key: cc_wishlist)
   Stores items as: { type: "destination"|"package", id: "..." }
   ============================================================ */

const Wishlist = {
    KEY: "cc_wishlist",

    getAll: function () {
        return Store.get(this.KEY, []);
    },

    save: function (items) {
        Store.set(this.KEY, items);
    },

    has: function (type, id) {
        return this.getAll().some(function (i) { return i.type === type && i.id === id; });
    },

    toggle: function (type, id) {
        let items = this.getAll();
        const idx = items.findIndex(function (i) { return i.type === type && i.id === id; });
        if (idx > -1) {
            items.splice(idx, 1);
            this.save(items);
            return { added: false };
        }
        items.push({ type: type, id: id, addedAt: new Date().toISOString() });
        this.save(items);
        return { added: true };
    },

    remove: function (type, id) {
        const items = this.getAll().filter(function (i) { return !(i.type === type && i.id === id); });
        this.save(items);
    },

    clear: function () { this.save([]); },

    count: function () { return this.getAll().length; }
};

/* Delegated click handler for any .wish-btn on the page */
function bindWishlistButtons() {
    document.addEventListener("click", function (e) {
        const btn = e.target.closest(".wish-btn");
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        const type = btn.getAttribute("data-type");
        const id = btn.getAttribute("data-id");
        const result = Wishlist.toggle(type, id);
        btn.classList.toggle("active", result.added);
        const icon = btn.querySelector("i");
        if (icon) {
            icon.classList.toggle("fa-heart", result.added);
            icon.classList.toggle("fa-regular", !result.added);
            icon.classList.toggle("fa-solid", result.added);
        }
        showToast(result.added ? "Added to wishlist!" : "Removed from wishlist.", result.added ? "success" : "info");
        // Update navbar badge
        const badge = document.getElementById("wishCount");
        if (badge) {
            const c = Wishlist.count();
            badge.textContent = c;
            badge.style.display = c > 0 ? "inline-block" : "none";
        }
        // Refresh account wishlist tab if visible
        const wishlistTab = document.getElementById("wishlistGrid");
        if (wishlistTab) renderWishlistTab();
    });
}

/* Render wishlist items into a container (used by account page) */
function renderWishlistTab() {
    const grid = document.getElementById("wishlistGrid");
    if (!grid) return;
    const items = Wishlist.getAll();
    const empty = document.getElementById("wishlistEmpty");

    if (items.length === 0) {
        grid.innerHTML = "";
        if (empty) empty.classList.remove("d-none");
        return;
    }
    if (empty) empty.classList.add("d-none");

    let html = "";
    items.forEach(function (item) {
        if (item.type === "destination") {
            const d = getDestinationById(item.id);
            if (!d) return;
            html +=
                "<div class='col-12 col-sm-6 col-lg-4 mb-3'>" +
                "<div class='card travel-card'>" +
                "<div class='card-img-wrap'><img src='" + d.image + "' class='card-img-top' alt='" + d.name + "' loading='lazy'>" +
                "<button class='wish-btn active' data-type='destination' data-id='" + d.id + "'><i class='fa-solid fa-heart'></i></button></div>" +
                "<div class='card-body'>" +
                "<h6 class='fw-bold mb-1'>" + escapeHtml(d.name) + "</h6>" +
                "<p class='text-muted small mb-2'>" + escapeHtml(d.state) + "</p>" +
                "<div class='d-flex justify-content-between align-items-center'>" +
                "<span class='price-tag'>" + formatINR(d.startingPrice) + "</span>" +
                "<a href='destination-details.html?id=" + d.id + "' class='btn btn-sm btn-soft'>View</a>" +
                "</div></div></div></div>";
        } else {
            const p = getPackageById(item.id);
            if (!p) return;
            html +=
                "<div class='col-12 col-sm-6 col-lg-4 mb-3'>" +
                "<div class='card travel-card'>" +
                "<div class='card-img-wrap'><img src='" + p.image + "' class='card-img-top' alt='" + p.name + "' loading='lazy'>" +
                "<button class='wish-btn active' data-type='package' data-id='" + p.id + "'><i class='fa-solid fa-heart'></i></button></div>" +
                "<div class='card-body'>" +
                "<h6 class='fw-bold mb-1'>" + escapeHtml(p.name) + "</h6>" +
                "<p class='text-muted small mb-2'>" + escapeHtml(p.destination) + " · " + escapeHtml(p.duration) + "</p>" +
                "<div class='d-flex justify-content-between align-items-center'>" +
                "<span class='price-tag'>" + formatINR(p.price) + "</span>" +
                "<a href='package-details.html?id=" + p.id + "' class='btn btn-sm btn-soft'>View</a>" +
                "</div></div></div></div>";
        }
    });
    grid.innerHTML = html;
}

/* Initial state for wishlist buttons rendered server-side/JS-side */
function syncWishlistButtons() {
    document.querySelectorAll(".wish-btn").forEach(function (btn) {
        const active = Wishlist.has(btn.getAttribute("data-type"), btn.getAttribute("data-id"));
        btn.classList.toggle("active", active);
        const icon = btn.querySelector("i");
        if (icon) {
            icon.classList.toggle("fa-solid", active);
            icon.classList.toggle("fa-regular", !active);
            icon.classList.toggle("fa-heart", active);
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {
    bindWishlistButtons();
    syncWishlistButtons();
});

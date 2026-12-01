/* ============================================================
   GoVibez - Package Comparison (LocalStorage key: cc_compare)
   Max 3 packages can be compared at once.
   ============================================================ */

const Comparison = {
    KEY: "cc_compare",
    MAX: 3,

    getSelected: function () {
        return Store.get(this.KEY, []);
    },

    save: function (ids) {
        Store.set(this.KEY, ids);
    },

    toggle: function (pkgId) {
        let ids = this.getSelected();
        const idx = ids.indexOf(pkgId);
        if (idx > -1) {
            ids.splice(idx, 1);
        } else {
            if (ids.length >= this.MAX) {
                showToast("You can compare up to " + this.MAX + " packages.", "warning");
                return false;
            }
            ids.push(pkgId);
        }
        this.save(ids);
        this.refreshCompareBar();
        return true;
    },

    clear: function () {
        this.save([]);
        this.refreshCompareBar();
    },

    /* Update checkbox states + compare bar visibility */
    refreshCompareBar: function () {
        const ids = this.getSelected();
        document.querySelectorAll(".compare-check").forEach(function (cb) {
            cb.checked = ids.indexOf(cb.getAttribute("data-id")) > -1;
        });
        const bar = document.getElementById("compareBar");
        if (bar) {
            bar.style.display = ids.length > 0 ? "flex" : "none";
            const countEl = document.getElementById("compareCount");
            if (countEl) countEl.textContent = ids.length + " selected";
        }
    },

    /* Build and show the comparison modal */
    showModal: function (ids) {
        const modalEl = document.getElementById("compareModal");
        if (!modalEl) return;
        const packages = ids.map(getPackageById).filter(Boolean);
        if (packages.length < 2) { showToast("Select at least 2 packages.", "warning"); return; }

        const body = document.getElementById("compareModalBody");
        let html = "<div class='table-responsive'><table class='table compare-table align-middle'>";
        html += "<thead><tr><th style='width:180px'></th>";
        packages.forEach(function (p) {
            html += "<th><img src='" + p.image + "' class='cmp-img' alt='" + p.name + "' loading='lazy' decoding='async'><br>" +
                    "<strong>" + escapeHtml(p.name) + "</strong></th>";
        });
        html += "</tr></thead><tbody>";

        function row(label, values) {
            let r = "<tr><td class='text-muted fw-semibold'>" + label + "</td>";
            values.forEach(function (v) { r += "<td>" + v + "</td>"; });
            return r + "</tr>";
        }

        html += row("Destination",
            packages.map(function (p) { return "<span class='badge badge-location'>" + escapeHtml(p.destination) + "</span>"; }));
        html += row("Duration", packages.map(function (p) { return escapeHtml(p.duration); }));
        html += row("Rating", packages.map(function (p) {
            return "<span class='stars'>" + "&#9733;".repeat(Math.round(p.rating)) + "</span> " + p.rating;
        }));
        html += row("Hotel", packages.map(function (p) { return escapeHtml(p.hotel); }));
        html += row("Food", packages.map(function (p) { return escapeHtml(p.food); }));
        html += row("Transport", packages.map(function (p) { return escapeHtml(p.transport); }));
        html += row("Price", packages.map(function (p) {
            return "<span class='price-tag'>" + formatINR(p.price) + "</span><br>" +
                   "<span class='price-strike'>" + formatINR(p.originalPrice) + "</span> " +
                   "<span class='price-save'>" + p.discount + "% off</span>";
        }));
        html += "</tbody></table></div>";

        body.innerHTML = html;
        new bootstrap.Modal(modalEl).show();
    }
};

/* Delegated handler for compare checkboxes */
function bindCompareCheckboxes() {
    document.addEventListener("change", function (e) {
        const cb = e.target.closest(".compare-check");
        if (!cb) return;
        Comparison.toggle(cb.getAttribute("data-id"));
        Comparison.refreshCompareBar();
    });
}

document.addEventListener("DOMContentLoaded", function () {
    bindCompareCheckboxes();
    Comparison.refreshCompareBar();
});

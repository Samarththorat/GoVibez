/* ============================================================
   GoVibez - Main Site Script
   Global UI: loader, back-to-top, toasts, navbar, card
   renderers, hero search, FAQ, contact/newsletter/login forms.
   ============================================================ */

/* ---------- Toast notification ---------- */
function showToast(message, type) {
    type = type || "success";
    let container = document.querySelector(".toast-container-custom");
    if (!container) {
        container = document.createElement("div");
        container.className = "toast-container-custom";
        document.body.appendChild(container);
    }
    const id = "toast-" + Date.now();
    const icons = { success: "fa-circle-check", danger: "fa-circle-xmark", info: "fa-circle-info", warning: "fa-triangle-exclamation" };
    const html =
        '<div id="' + id + '" class="toast align-items-center text-bg-' + type + ' border-0" role="alert">' +
        '<div class="d-flex"><div class="toast-body"><i class="fa-solid ' + (icons[type] || icons.info) + ' me-2"></i>' + escapeHtml(message) + '</div>' +
        '<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div></div>';
    container.insertAdjacentHTML("beforeend", html);
    const el = document.getElementById(id);
    const toast = new bootstrap.Toast(el, { delay: 3500 });
    toast.show();
    el.addEventListener("hidden.bs.toast", function () { el.remove(); });
}

/* ---------- Helpers ---------- */
function starsHtml(rating) {
    const full = Math.round(rating);
    let s = "";
    for (let i = 1; i <= 5; i++) {
        s += i <= full ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>';
    }
    return '<span class="stars">' + s + '</span>';
}

function categoryLabel(cat) {
    const map = { beach: "Beach", mountain: "Mountain", heritage: "Heritage", adventure: "Adventure", nature: "Nature", spiritual: "Spiritual" };
    return map[cat] || cat;
}

function wishBtnHtml(type, id) {
    const active = (typeof Wishlist !== "undefined") && Wishlist.has(type, id);
    return '<button class="wish-btn' + (active ? " active" : "") + '" data-type="' + type + '" data-id="' + id + '" title="Wishlist" aria-label="Toggle wishlist">' +
        '<i class="' + (active ? "fa-solid" : "fa-regular") + ' fa-heart"></i></button>';
}

/* ---------- Destination card ---------- */
function destinationCardHtml(d) {
    return (
        "<div class='col-12 col-sm-6 col-lg-4 mb-4'>" +
        "<div class='card travel-card'>" +
        "<div class='card-img-wrap'>" +
        "<img src='" + d.image + "' class='card-img-top' alt='" + escapeHtml(d.name) + "' loading='lazy'>" +
        wishBtnHtml("destination", d.id) +
        "</div>" +
        "<div class='card-body'>" +
        "<div class='d-flex justify-content-between align-items-start mb-1'>" +
        "<h5 class='card-title fw-bold mb-0'>" + escapeHtml(d.name) + "</h5>" +
        "<span class='badge badge-location'><i class='fa-solid fa-location-dot me-1'></i>" + escapeHtml(d.state) + "</span>" +
        "</div>" +
        "<div class='mb-1'><span class='badge badge-cat mb-1'>" + categoryLabel(d.category) + "</span>" +
        starsHtml(d.rating) + " <small class='text-muted'>" + d.rating + " (" + d.reviews + ")</small></div>" +
        "<p class='card-text text-muted' style='font-size:.9rem'>" + escapeHtml(d.description) + "</p>" +
        "<div class='d-flex justify-content-between align-items-center'>" +
        "<span class='price-tag'>" + formatINR(d.startingPrice) + " <small class='text-muted fw-normal'>/person</small></span>" +
        "<a href='destination-details.html?id=" + d.id + "' class='btn btn-soft btn-sm'>View Details</a>" +
        "</div></div></div></div>"
    );
}

/* ---------- Destination card (list view - horizontal) ---------- */
function destinationListCardHtml(d) {
    return (
        "<div class='col-12 mb-3'>" +
        "<div class='card travel-card dest-list-card'>" +
        "<div class='row g-0'>" +
        "<div class='col-12 col-md-4 card-img-wrap'>" +
        "<img src='" + d.image + "' class='dest-list-img' alt='" + escapeHtml(d.name) + "' loading='lazy' decoding='async'>" +
        wishBtnHtml("destination", d.id) +
        "</div>" +
        "<div class='col-12 col-md-8'>" +
        "<div class='card-body'>" +
        "<div class='d-flex justify-content-between align-items-start mb-1 flex-wrap gap-2'>" +
        "<h5 class='card-title fw-bold mb-0'>" + escapeHtml(d.name) + "</h5>" +
        "<div><span class='badge badge-location me-1'><i class='fa-solid fa-location-dot me-1'></i>" + escapeHtml(d.state) + "</span>" +
        "<span class='badge badge-cat'>" + categoryLabel(d.category) + "</span></div>" +
        "</div>" +
        "<div class='mb-2'>" + starsHtml(d.rating) + " <small class='text-muted'>" + d.rating + " (" + d.reviews + " reviews)</small>" +
        " <span class='ms-2 small text-muted'><i class='fa-solid fa-sun me-1'></i>Best: " + escapeHtml(d.bestTime) + "</span></div>" +
        "<p class='card-text text-muted mb-3' style='font-size:.92rem'>" + escapeHtml(d.description) + "</p>" +
        "<div class='d-flex justify-content-between align-items-center flex-wrap gap-2'>" +
        "<span class='price-tag'>" + formatINR(d.startingPrice) + " <small class='text-muted fw-normal'>/person</small></span>" +
        "<div class='d-flex gap-2'>" +
        "<a href='destination-details.html?id=" + d.id + "' class='btn btn-outline-primary btn-sm'>View Details</a>" +
        "<a href='booking.html?dest=" + d.id + "' class='btn btn-primary btn-sm'>Book Now</a>" +
        "</div></div></div></div></div></div>"
    );
}

/* ---------- Package card ---------- */
function packageCardHtml(p) {
    return (
        "<div class='col-12 col-md-6 col-lg-4 mb-4'>" +
        "<div class='card travel-card'>" +
        "<div class='card-img-wrap'>" +
        "<img src='" + p.image + "' class='card-img-top' alt='" + escapeHtml(p.name) + "' loading='lazy'>" +
        "<span class='discount-badge'>" + p.discount + "% OFF</span>" +
        wishBtnHtml("package", p.id) +
        "</div>" +
        "<div class='card-body'>" +
        "<div class='d-flex justify-content-between align-items-start mb-1'>" +
        "<h5 class='card-title fw-bold mb-0' style='font-size:1.02rem'>" + escapeHtml(p.name) + "</h5>" +
        "<span class='badge bg-light text-dark border'><i class='fa-solid fa-clock me-1'></i>" + escapeHtml(p.duration) + "</span>" +
        "</div>" +
        "<p class='text-muted mb-2' style='font-size:.85rem'><i class='fa-solid fa-location-dot me-1'></i>" + escapeHtml(p.destination) +
        " &nbsp;" + starsHtml(p.rating) + " <small>" + p.rating + "</small></p>" +
        "<div class='mb-2'>" +
        "<div class='package-facility'><i class='fa-solid fa-hotel'></i> " + escapeHtml(p.hotel) + "</div>" +
        "<div class='package-facility'><i class='fa-solid fa-utensils'></i> " + escapeHtml(p.food) + "</div>" +
        "<div class='package-facility'><i class='fa-solid fa-bus'></i> " + escapeHtml(p.transport) + "</div>" +
        "</div>" +
        "<div class='d-flex justify-content-between align-items-center mb-2'>" +
        "<div><span class='price-tag'>" + formatINR(p.price) + "</span> " +
        "<span class='price-strike'>" + formatINR(p.originalPrice) + "</span> " +
        "<span class='price-save d-block'>Save " + formatINR(p.originalPrice - p.price) + "</span></div>" +
        "</div>" +
        "<div class='d-flex gap-2'>" +
        "<a href='package-details.html?id=" + p.id + "' class='btn btn-outline-primary btn-sm flex-fill'>View Details</a>" +
        "<a href='booking.html?pkg=" + p.id + "' class='btn btn-primary btn-sm flex-fill'>Book Now</a>" +
        "</div>" +
        "<div class='form-check mt-2'>" +
        "<input class='form-check-input compare-check' type='checkbox' data-id='" + p.id + "' id='cmp-" + p.id + "'>" +
        "<label class='form-check-label small text-muted' for='cmp-" + p.id + "'>Add to compare</label>" +
        "</div>" +
        "</div></div></div>"
    );
}

/* ============================================================
   Page initialisation
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {

    /* ---- Page loader ---- */
    const loader = document.getElementById("pageLoader");
    if (loader) {
        window.addEventListener("load", function () {
            setTimeout(function () { loader.classList.add("hide"); }, 250);
        });
        setTimeout(function () { loader.classList.add("hide"); }, 3000);
    }

    /* ---- Back to top ---- */
    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
        window.addEventListener("scroll", function () {
            backToTop.classList.toggle("show", window.scrollY > 350);
        });
        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ---- Active nav link ---- */
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
        const href = link.getAttribute("href");
        if (href === currentPage) link.classList.add("active");
    });

    /* ---- Navbar wishlist badge ---- */
    const wishBadge = document.getElementById("wishCount");
    if (wishBadge && typeof Wishlist !== "undefined") {
        wishBadge.textContent = Wishlist.count();
        wishBadge.style.display = Wishlist.count() > 0 ? "inline-block" : "none";
    }

    /* ---- Hero advanced search ---- */
    const heroForm = document.getElementById("heroSearchForm");
    if (heroForm) {
        // populate destination options from data
        const destSel = document.getElementById("heroDestination");
        if (destSel && typeof DESTINATIONS !== "undefined") {
            DESTINATIONS.forEach(function (d) {
                const opt = document.createElement("option");
                opt.value = d.id;
                opt.textContent = d.name + " - " + d.state;
                destSel.appendChild(opt);
            });
        }
        heroForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const dest = destSel.value;
            const date = document.getElementById("heroDate").value;
            const ret = document.getElementById("heroReturn").value;
            const trav = document.getElementById("heroTravellers").value;
            let url = "booking.html";
            const qs = [];
            if (dest) qs.push("dest=" + dest);
            if (date) qs.push("date=" + date);
            if (ret) qs.push("ret=" + ret);
            if (trav && trav !== "1") qs.push("travellers=" + trav);
            if (qs.length) url += "?" + qs.join("&");
            window.location.href = url;
        });
    }

    /* ---- Popular destinations on index ---- */
    const popularGrid = document.getElementById("popularDestinationGrid");
    if (popularGrid && typeof DESTINATIONS !== "undefined") {
        const popular = DESTINATIONS.slice().sort(function (a, b) { return b.popularity - a.popularity; }).slice(0, 6);
        popular.forEach(function (d) { popularGrid.insertAdjacentHTML("beforeend", destinationCardHtml(d)); });
    }

    /* ---- Trending destinations (sorted by rating) ---- */
    const trendingGrid = document.getElementById("trendingDestinationGrid");
    if (trendingGrid && typeof DESTINATIONS !== "undefined") {
        const trending = DESTINATIONS.slice().sort(function (a, b) { return b.rating - a.rating; }).slice(0, 4);
        trending.forEach(function (d) { trendingGrid.insertAdjacentHTML("beforeend", destinationCardHtml(d)); });
    }

    /* ---- Featured packages on index ---- */
    const featuredGrid = document.getElementById("featuredPackageGrid");
    if (featuredGrid && typeof PACKAGES !== "undefined") {
        PACKAGES.slice().sort(function (a, b) { return b.discount - a.discount; }).slice(0, 3)
            .forEach(function (p) { featuredGrid.insertAdjacentHTML("beforeend", packageCardHtml(p)); });
    }

    /* ---- Experience tiles filter ---- */
    document.querySelectorAll(".exp-tile[data-category]").forEach(function (tile) {
        tile.addEventListener("click", function () {
            const cat = tile.getAttribute("data-category");
            window.location.href = "destination.html?category=" + cat;
        });
    });

    /* ---- Login form ---- */
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            clearFieldError(document.getElementById("loginEmail"));
            clearFieldError(document.getElementById("loginPassword"));
            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;
            let valid = true;
            if (!Validator.isRequired(email) || !Validator.isEmail(email)) {
                showFieldError(document.getElementById("loginEmail"), "Please enter a valid email address."); valid = false;
            }
            if (!Validator.isRequired(password)) {
                showFieldError(document.getElementById("loginPassword"), "Password is required."); valid = false;
            }
            if (!valid) return;
            const result = Auth.login(email, password);
            if (result.success) {
                showToast(result.message, "success");
                setTimeout(function () { window.location.href = "index.html"; }, 900);
            } else {
                showToast(result.message, "danger");
            }
        });
    }

    /* ---- Signup form ---- */
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        const pwd = document.getElementById("signupPassword");
        const confirmPwd = document.getElementById("signupConfirmPassword");
        function checkPasswordMatch() {
            if (Validator.isRequired(confirmPwd.value)) {
                if (pwd.value === confirmPwd.value) clearFieldError(confirmPwd);
                else showFieldError(confirmPwd, "Passwords do not match.");
            }
        }
        confirmPwd.addEventListener("input", checkPasswordMatch);
        pwd.addEventListener("input", checkPasswordMatch);

        signupForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("signupName").value;
            const email = document.getElementById("signupEmail").value;
            const mobile = document.getElementById("signupMobile").value;
            const password = pwd.value;

            const fields = [
                [document.getElementById("signupName"), Validator.isRequired(name), "Full name is required."],
                [document.getElementById("signupEmail"), Validator.isEmail(email), "Please enter a valid email address."],
                [document.getElementById("signupMobile"), Validator.isMobile(mobile), "Please enter a valid 10-digit mobile number."],
                [pwd, Validator.minLength(password, 6), "Password must be at least 6 characters."],
                [confirmPwd, Validator.isRequired(confirmPwd.value) && password === confirmPwd.value, "Passwords do not match."]
            ];
            let valid = true;
            fields.forEach(function (f) {
                if (!f[1]) { showFieldError(f[0], f[2]); valid = false; }
                else clearFieldError(f[0]);
            });
            if (!valid) return;

            const result = Auth.signup(name, email, mobile, password);
            if (result.success) {
                showToast(result.message, "success");
                setTimeout(function () { window.location.href = "login.html"; }, 1200);
            } else {
                showToast(result.message, "danger");
            }
        });
    }

    /* ---- Contact form ---- */
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("contactName");
            const email = document.getElementById("contactEmail");
            const phone = document.getElementById("contactPhone");
            const subject = document.getElementById("contactSubject");
            const message = document.getElementById("contactMessage");
            let valid = true;
            function check(field, ok, msg) {
                if (!ok) { showFieldError(field, msg); valid = false; }
                else clearFieldError(field);
            }
            check(name, Validator.isRequired(name.value), "Name is required.");
            check(email, Validator.isEmail(email.value), "Please enter a valid email address.");
            check(phone, Validator.isMobile(phone.value), "Please enter a valid 10-digit mobile number.");
            check(subject, Validator.isRequired(subject.value), "Subject is required.");
            check(message, Validator.minLength(message.value, 10), "Message must be at least 10 characters.");
            if (!valid) { showToast("Please fix the highlighted fields.", "warning"); return; }

            const msgs = Store.get("cc_messages", []);
            msgs.push({ name: name.value, email: email.value, phone: phone.value, subject: subject.value, message: message.value, date: new Date().toISOString() });
            Store.set("cc_messages", msgs);
            contactForm.reset();
            showToast("Thank you! Your message has been sent. We will get back to you soon.", "success");
        });
    }

    /* ---- Newsletter form ---- */
    const newsletterForm = document.getElementById("newsletterForm");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const input = document.getElementById("newsletterEmail");
            if (Validator.isEmail(input.value)) {
                const subs = Store.get("cc_subscribers", []);
                if (subs.indexOf(input.value.trim().toLowerCase()) === -1) {
                    subs.push(input.value.trim().toLowerCase());
                    Store.set("cc_subscribers", subs);
                }
                input.value = "";
                showToast("Subscribed successfully! Thank you.", "success");
            } else {
                showFieldError(input, "Please enter a valid email address.");
                showToast("Please enter a valid email address.", "warning");
            }
        });
    }

    /* ---- FAQ accordion ---- */
    document.querySelectorAll(".faq-question").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const item = btn.closest(".faq-item");
            const wasOpen = item.classList.contains("open");
            // close siblings in same group
            item.parentElement.querySelectorAll(".faq-item.open").forEach(function (o) { o.classList.remove("open"); });
            if (!wasOpen) item.classList.add("open");
        });
    });

    /* ---- Track recently viewed ---- */
    document.addEventListener("click", function (e) {
        const link = e.target.closest("a[href]");
        if (!link) return;
        const href = link.getAttribute("href");
        const m = href.match(/[?&]id=([a-z]+)/);
        if (m && href.indexOf("destination-details") > -1 && typeof Booking !== "undefined") {
            Booking.addRecentlyViewed(m[1]);
        }
        const s = href.match(/[?&]search=([a-zA-Z]+)/);
        if (s && typeof Booking !== "undefined" && typeof DESTINATIONS !== "undefined") {
            const found = DESTINATIONS.find(function (d) { return d.name.toLowerCase() === s[1].toLowerCase(); });
            if (found) Booking.addRecentlyViewed(found.id);
        }
    });

    /* ---- Recently viewed on account page ---- */
    if (typeof renderRecentlyViewed === "function") {
        renderRecentlyViewed("recentlyViewedGrid");
    }
});

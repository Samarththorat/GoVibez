/* ============================================================
   GoVibez - Main Site Script
   Global UI: loader, back-to-top, toasts, navbar, cards,
   destination search, package filters, forms, newsletter.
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

/* ---------- Stars HTML helper ---------- */
function starsHtml(rating) {
    const full = Math.round(rating);
    let s = "";
    for (let i = 1; i <= 5; i++) {
        s += i <= full ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>';
    }
    return '<span class="stars">' + s + '</span>';
}

/* ---------- Destination card HTML ---------- */
function destinationCardHtml(d, showBookBtn) {
    showBookBtn = showBookBtn !== false;
    return (
        "<div class='col-12 col-sm-6 col-lg-4 mb-4'>" +
        "<div class='card travel-card'>" +
        "<div class='card-img-wrap'><img src='" + d.image + "' class='card-img-top' alt='" + escapeHtml(d.name) + "' loading='lazy'></div>" +
        "<div class='card-body'>" +
        "<div class='d-flex justify-content-between align-items-start'>" +
        "<h5 class='card-title fw-bold mb-1'>" + escapeHtml(d.name) + "</h5>" +
        "<span class='badge badge-location'><i class='fa-solid fa-location-dot me-1'></i>" + escapeHtml(d.state) + "</span>" +
        "</div>" +
        "<div class='mb-2'>" + starsHtml(d.rating) +
        " <small class='text-muted'>" + d.rating + " (" + d.reviews + ")</small></div>" +
        "<p class='card-text text-muted' style='font-size:.92rem'>" + escapeHtml(d.description) + "</p>" +
        "<div class='d-flex justify-content-between align-items-center'>" +
        "<span class='price-tag'>₹" + d.startingPrice.toLocaleString("en-IN") + " <small class='text-muted fw-normal'>/person</small></span>" +
        (showBookBtn ? "<a href='booking.html?dest=" + d.id + "' class='btn btn-primary btn-sm'>Book Now</a>" : "") +
        "</div></div></div></div>"
    );
}

/* ---------- Package card HTML ---------- */
function packageCardHtml(p) {
    return (
        "<div class='col-12 col-md-6 col-lg-4 mb-4 package-item' data-price='" + p.price + "'>" +
        "<div class='card travel-card'>" +
        "<div class='card-img-wrap'><img src='" + p.image + "' class='card-img-top' alt='" + escapeHtml(p.name) + "' loading='lazy'></div>" +
        "<div class='card-body'>" +
        "<div class='d-flex justify-content-between align-items-start mb-1'>" +
        "<h5 class='card-title fw-bold mb-0'>" + escapeHtml(p.name) + "</h5>" +
        "<span class='badge bg-light text-dark border'><i class='fa-solid fa-clock me-1'></i>" + escapeHtml(p.duration) + "</span>" +
        "</div>" +
        "<p class='text-muted mb-2' style='font-size:.9rem'>" + escapeHtml(p.description) + "</p>" +
        "<div class='mb-2'>" + starsHtml(p.rating) +
        " <small class='text-muted'>" + p.rating + " rating</small></div>" +
        "<div class='mb-3'>" +
        "<div class='package-facility'><i class='fa-solid fa-hotel'></i> " + escapeHtml(p.hotel) + "</div>" +
        "<div class='package-facility'><i class='fa-solid fa-utensils'></i> " + escapeHtml(p.food) + "</div>" +
        "<div class='package-facility'><i class='fa-solid fa-bus'></i> " + escapeHtml(p.transport) + "</div>" +
        "</div>" +
        "<div class='d-flex justify-content-between align-items-center'>" +
        "<span class='price-tag'>₹" + p.price.toLocaleString("en-IN") + " <small class='text-muted fw-normal'>/person</small></span>" +
        "<a href='booking.html?pkg=" + p.id + "' class='btn btn-primary btn-sm'>Book Now</a>" +
        "</div></div></div></div>"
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
        // Failsafe: hide after 3s even if load event is slow
        setTimeout(function () { loader.classList.add("hide"); }, 3000);
    }

    /* ---- Back to top button ---- */
    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
        window.addEventListener("scroll", function () {
            backToTop.classList.toggle("show", window.scrollY > 350);
        });
        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ---- Mark active nav link ---- */
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
        const href = link.getAttribute("href");
        if (href === currentPage) link.classList.add("active");
    });

    /* ---- Hero search box (index) ---- */
    const heroForm = document.getElementById("heroSearchForm");
    if (heroForm) {
        heroForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const dest = document.getElementById("heroDestination").value;
            if (dest) {
                window.location.href = "destination.html?search=" + encodeURIComponent(dest);
            } else {
                window.location.href = "destination.html";
            }
        });
    }

    /* ---- Destination page: grid + search ---- */
    const destGrid = document.getElementById("destinationGrid");
    if (destGrid && typeof DESTINATIONS !== "undefined") {
        const searchInput = document.getElementById("destinationSearch");
        const emptyMsg = document.getElementById("destinationEmpty");

        function renderDestinations(filterText) {
            filterText = (filterText || "").toLowerCase().trim();
            const filtered = DESTINATIONS.filter(function (d) {
                return d.name.toLowerCase().includes(filterText) ||
                       d.state.toLowerCase().includes(filterText);
            });
            destGrid.innerHTML = "";
            if (filtered.length === 0) {
                if (emptyMsg) emptyMsg.style.display = "block";
            } else {
                if (emptyMsg) emptyMsg.style.display = "none";
                filtered.forEach(function (d) { destGrid.insertAdjacentHTML("beforeend", destinationCardHtml(d)); });
            }
        }

        // Initial filter from URL (?search=goa) or ?dest= preselect
        const params = new URLSearchParams(window.location.search);
        const initialSearch = params.get("search") || "";
        if (searchInput) searchInput.value = initialSearch;
        renderDestinations(initialSearch);

        if (searchInput) {
            searchInput.addEventListener("input", function () {
                renderDestinations(searchInput.value);
            });
        }
    }

    /* ---- Packages page: render + price filter ---- */
    const pkgGrid = document.getElementById("packageGrid");
    if (pkgGrid && typeof PACKAGES !== "undefined") {
        let activeFilter = "all";

        function renderPackages() {
            let filtered = PACKAGES;
            if (activeFilter !== "all") {
                filtered = PACKAGES.filter(function (p) {
                    const price = p.price;
                    if (activeFilter === "under10k") return price < 10000;
                    if (activeFilter === "10k-15k") return price >= 10000 && price <= 15000;
                    if (activeFilter === "15k-20k") return price > 15000 && price <= 20000;
                    if (activeFilter === "above20k") return price > 20000;
                    return true;
                });
            }
            pkgGrid.innerHTML = "";
            if (filtered.length === 0) {
                pkgGrid.innerHTML = '<div class="col-12"><div class="empty-state"><i class="fa-solid fa-box-open"></i><h5>No packages in this price range</h5><p>Try selecting a different filter.</p></div></div>';
            } else {
                filtered.forEach(function (p) { pkgGrid.insertAdjacentHTML("beforeend", packageCardHtml(p)); });
            }
        }

        renderPackages();

        document.querySelectorAll("[data-price-filter]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                document.querySelectorAll("[data-price-filter]").forEach(function (b) { b.classList.remove("active"); });
                btn.classList.add("active");
                activeFilter = btn.getAttribute("data-price-filter");
                renderPackages();
            });
        });
    }

    /* ---- Featured packages on index (static cards get Book Now links) ---- */
    const featuredGrid = document.getElementById("featuredPackageGrid");
    if (featuredGrid && typeof PACKAGES !== "undefined") {
        // Show first 3 packages
        PACKAGES.slice(0, 3).forEach(function (p) {
            featuredGrid.insertAdjacentHTML("beforeend", packageCardHtml(p));
        });
    }

    /* ---- Popular destinations on index ---- */
    const popularGrid = document.getElementById("popularDestinationGrid");
    if (popularGrid && typeof DESTINATIONS !== "undefined") {
        DESTINATIONS.slice(0, 3).forEach(function (d) {
            popularGrid.insertAdjacentHTML("beforeend",
                "<div class='col-12 col-md-4 mb-4'>" +
                "<div class='card travel-card'>" +
                "<div class='card-img-wrap'><img src='" + d.image + "' class='card-img-top' alt='" + escapeHtml(d.name) + "' loading='lazy'></div>" +
                "<div class='card-body'>" +
                "<div class='d-flex justify-content-between align-items-start mb-2'>" +
                "<h5 class='card-title fw-bold mb-0'>" + escapeHtml(d.name) + "</h5>" +
                "<span class='badge badge-location'><i class='fa-solid fa-location-dot me-1'></i>" + escapeHtml(d.state) + "</span>" +
                "</div>" +
                "<div class='mb-2'>" + starsHtml(d.rating) + " <small class='text-muted'>" + d.rating + "</small></div>" +
                "<p class='card-text text-muted' style='font-size:.92rem'>" + escapeHtml(d.description) + "</p>" +
                "<a href='destination.html?search=" + encodeURIComponent(d.name) + "' class='btn btn-outline-primary btn-sm'>Explore</a>" +
                "</div></div></div>"
            );
        });
    }

    /* ---- Login form ---- */
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            clearFieldError(loginForm.querySelector("#loginEmail"));
            clearFieldError(loginForm.querySelector("#loginPassword"));

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;
            let valid = true;

            if (!Validator.isRequired(email) || !Validator.isEmail(email)) {
                showFieldError(document.getElementById("loginEmail"), "Please enter a valid email address.");
                valid = false;
            }
            if (!Validator.isRequired(password)) {
                showFieldError(document.getElementById("loginPassword"), "Password is required.");
                valid = false;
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

        // Live password match check
        function checkPasswordMatch() {
            if (Validator.isRequired(confirmPwd.value)) {
                if (pwd.value === confirmPwd.value) {
                    clearFieldError(confirmPwd);
                } else {
                    showFieldError(confirmPwd, "Passwords do not match.");
                }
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

            // Demo: store message locally
            let msgs = [];
            try { msgs = JSON.parse(localStorage.getItem("cc_messages")) || []; } catch (err) { msgs = []; }
            msgs.push({ name: name.value, email: email.value, phone: phone.value, subject: subject.value, message: message.value, date: new Date().toISOString() });
            localStorage.setItem("cc_messages", JSON.stringify(msgs));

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
                let subs = [];
                try { subs = JSON.parse(localStorage.getItem("cc_subscribers")) || []; } catch (err) { subs = []; }
                if (subs.indexOf(input.value.trim().toLowerCase()) === -1) {
                    subs.push(input.value.trim().toLowerCase());
                    localStorage.setItem("cc_subscribers", JSON.stringify(subs));
                }
                input.value = "";
                showToast("Subscribed successfully! Thank you.", "success");
            } else {
                showFieldError(input, "Please enter a valid email address.");
                showToast("Please enter a valid email address.", "warning");
            }
        });
    }

    /* ---- Track recently viewed destinations ---- */
    document.addEventListener("click", function (e) {
        const link = e.target.closest("a[href]");
        if (!link) return;
        const href = link.getAttribute("href");
        const match = href.match(/[?&](dest|search)=([a-zA-Z]+)/);
        if (match && typeof Booking !== "undefined") {
            // search param is a name; dest param is an id - resolve both to id
            let id = match[2].toLowerCase();
            if (match[1] === "search" && typeof getDestinationById === "function") {
                const found = DESTINATIONS.find(function (d) { return d.name.toLowerCase() === id; });
                if (found) id = found.id;
            }
            Booking.addRecentlyViewed(id);
        }
    });

    /* ---- Recently viewed on account page ---- */
    if (typeof renderRecentlyViewed === "function") {
        renderRecentlyViewed("recentlyViewedGrid");
    }
});

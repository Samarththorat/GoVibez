/* ============================================================
   GoVibez - Booking System (demo, LocalStorage based)
   6-step wizard: destination/package -> traveller info ->
   dates & preferences -> price + coupon -> payment -> confirm
   ============================================================ */

const Booking = {
    BOOKINGS_KEY: "cc_bookings",

    /* ---------- Storage ---------- */
    getBookings: function () {
        return Store.get(this.BOOKINGS_KEY, []);
    },
    saveBookings: function (bookings) {
        Store.set(this.BOOKINGS_KEY, bookings);
    },
    getBookingById: function (id) {
        return this.getBookings().find(function (b) { return b.id === id; }) || null;
    },

    /* ---------- Booking ID ---------- */
    generateBookingId: function () {
        const rand = Math.floor(100000 + Math.random() * 900000);
        return "GV-" + new Date().getFullYear() + "-" + rand;
    },

    /* ---------- Create booking ---------- */
    createBooking: function (data) {
        const bookings = this.getBookings();
        const subtotal = data.pricePerPerson * data.travellers;
        const discount = data.discount || 0;
        const booking = {
            id: this.generateBookingId(),
            name: data.name,
            email: data.email,
            mobile: data.mobile,
            destination: data.destination,
            packageId: data.packageId || null,
            packageName: data.packageName || null,
            travelDate: data.travelDate,
            returnDate: data.returnDate || null,
            travellers: Number(data.travellers),
            pricePerPerson: Number(data.pricePerPerson),
            subtotal: subtotal,
            discount: discount,
            coupon: data.coupon || null,
            paymentMethod: data.paymentMethod || "UPI",
            totalAmount: Math.max(0, subtotal - discount),
            status: "Confirmed",
            createdAt: new Date().toISOString()
        };
        bookings.unshift(booking);
        this.saveBookings(bookings);
        return booking;
    },

    cancelBooking: function (id) {
        const bookings = this.getBookings();
        const b = bookings.find(function (x) { return x.id === id; });
        if (b && b.status === "Confirmed") {
            b.status = "Cancelled";
            this.saveBookings(bookings);
            return true;
        }
        return false;
    },

    /* ---------- Recently viewed ---------- */
    addRecentlyViewed: function (destinationId) {
        let viewed = Store.get("cc_recent", []);
        viewed = viewed.filter(function (id) { return id !== destinationId; });
        viewed.unshift(destinationId);
        viewed = viewed.slice(0, 4);
        Store.set("cc_recent", viewed);
    },
    getRecentlyViewed: function () {
        return Store.get("cc_recent", []);
    },

    /* ---------- Booking history table ---------- */
    renderBookingsTable: function (containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const bookings = this.getBookings();

        if (bookings.length === 0) {
            container.innerHTML =
                '<div class="empty-state"><i class="fa-solid fa-ticket"></i>' +
                '<h5>No bookings yet</h5><p>Book your first trip to see it here!</p>' +
                '<a href="packages.html" class="btn btn-primary">Explore Packages</a></div>';
            return;
        }

        const session = Auth.getSession ? Auth.getSession() : null;
        let rows = "";
        bookings.forEach(function (b) {
            const date = new Date(b.createdAt).toLocaleDateString("en-IN", {
                day: "numeric", month: "short", year: "numeric"
            });
            const statusClass = b.status === "Confirmed" ? "bg-success" :
                                b.status === "Cancelled" ? "bg-danger" : "bg-secondary";
            let actions = "<button class='btn btn-sm btn-outline-primary' onclick='Receipt.download(Booking.getBookingById(\"" + b.id + "\"))'><i class='fa-solid fa-download'></i></button> " +
                          "<button class='btn btn-sm btn-outline-secondary' onclick='Receipt.print(Booking.getBookingById(\"" + b.id + "\"))'><i class='fa-solid fa-print'></i></button>";
            if (b.status === "Confirmed") {
                actions += " <button class='btn btn-sm btn-outline-danger' onclick='cancelBookingFromTable(\"" + b.id + "\")'><i class='fa-solid fa-xmark'></i> Cancel</button>";
            }
            rows +=
                "<tr>" +
                "<td><strong>" + escapeHtml(b.id) + "</strong><br><small class='text-muted'>" + date + "</small></td>" +
                "<td>" + escapeHtml(b.destination) + (b.packageName ? "<br><small class='text-muted'>" + escapeHtml(b.packageName) + "</small>" : "") + "</td>" +
                "<td>" + escapeHtml(b.travelDate) + (b.returnDate ? " → " + escapeHtml(b.returnDate) : "") + "</td>" +
                "<td>" + b.travellers + "</td>" +
                "<td>" + escapeHtml(b.paymentMethod || "-") + "</td>" +
                "<td><strong>₹" + Number(b.totalAmount).toLocaleString("en-IN") + "</strong></td>" +
                "<td><span class='badge " + statusClass + "'>" + escapeHtml(b.status) + "</span></td>" +
                "<td class='text-nowrap'>" + actions + "</td>" +
                "</tr>";
        });

        container.innerHTML =
            "<div class='table-responsive'><table class='table table-hover align-middle'>" +
            "<thead class='table-light'><tr>" +
            "<th>Booking ID</th><th>Destination</th><th>Dates</th><th>Travellers</th>" +
            "<th>Payment</th><th>Total</th><th>Status</th><th>Actions</th>" +
            "</tr></thead><tbody>" + rows + "</tbody></table></div>";
    }
};

/* Global helper used by inline onclick in history table */
function cancelBookingFromTable(id) {
    if (confirm("Are you sure you want to cancel booking " + id + "?")) {
        if (Booking.cancelBooking(id)) {
            showToast("Booking " + id + " cancelled.", "info");
            Booking.renderBookingsTable("bookingHistoryTable");
            Booking.renderBookingsTable("accountBookingsTable");
        } else {
            showToast("Only confirmed bookings can be cancelled.", "warning");
        }
    }
}

/* Render "recently viewed" destination cards into a container */
function renderRecentlyViewed(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const ids = Booking.getRecentlyViewed();
    if (ids.length === 0) { container.innerHTML = ""; return; }
    let html = "";
    ids.forEach(function (id) {
        const d = getDestinationById(id);
        if (!d) return;
        html +=
            "<div class='col-6 col-md-3 mb-3'>" +
            "<a href='destination-details.html?id=" + d.id + "' class='text-decoration-none'>" +
            "<div class='card travel-card'>" +
            "<div class='card-img-wrap'><img src='" + d.image + "' class='card-img-top' alt='" + d.name + "' loading='lazy'></div>" +
            "<div class='card-body p-2 text-center'>" +
            "<h6 class='card-title mb-0 text-dark'>" + d.name + "</h6>" +
            "</div></div></a></div>";
    });
    container.innerHTML = html;
}

/* ============================================================
   Booking wizard wiring (booking.html)
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("bookingWizard");
    if (!form) {
        Booking.renderBookingsTable("bookingHistoryTable");
        Booking.renderBookingsTable("accountBookingsTable");
        return;
    }

    /* ----- Element refs ----- */
    const steps = Array.from(document.querySelectorAll(".wizard-step"));
    const panels = Array.from(document.querySelectorAll(".wizard-panel"));
    const destSelect = document.getElementById("bookingDestination");
    const pkgSelect = document.getElementById("bookingPackage");
    const nameInput = document.getElementById("bookingName");
    const emailInput = document.getElementById("bookingEmail");
    const mobileInput = document.getElementById("bookingMobile");
    const dateInput = document.getElementById("bookingDate");
    const returnDateInput = document.getElementById("bookingReturnDate");
    const travellersInput = document.getElementById("bookingTravellers");
    const notesInput = document.getElementById("bookingNotes");
    const couponInput = document.getElementById("couponCode");
    const applyCouponBtn = document.getElementById("applyCouponBtn");
    const paymentRadios = document.querySelectorAll("input[name='paymentMethod']");

    // price display
    const ppEl = document.getElementById("pricePerPerson");
    const subEl = document.getElementById("subtotalAmount");
    const discEl = document.getElementById("discountAmount");
    const discRow = document.getElementById("discountRow");
    const couponLabel = document.getElementById("couponLabel");
    const totalEl = document.getElementById("totalAmount");
    const sumTravellers = document.getElementById("summaryTravellers");
    const sumDest = document.getElementById("summaryDestination");
    const sumPkg = document.getElementById("summaryPackage");
    const sumDates = document.getElementById("summaryDates");

    // confirmation
    const confirmBox = document.getElementById("bookingConfirm");
    const confirmId = document.getElementById("confirmBookingId");
    const confirmDest = document.getElementById("confirmDestination");
    const confirmPkg = document.getElementById("confirmPackage");
    const confirmDates = document.getElementById("confirmDates");
    const confirmTravellers = document.getElementById("confirmTravellers");
    const confirmPayment = document.getElementById("confirmPayment");
    const confirmTotal = document.getElementById("confirmTotal");

    // state
    let currentStep = 1;
    let currentPrice = 0;
    let appliedCoupon = null;
    let lastBooking = null;

    /* ----- Init ----- */
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    returnDateInput.setAttribute("min", tomorrow);

    DESTINATIONS.forEach(function (d) {
        const opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = d.name + " (" + d.state + ") - from " + formatINR(d.startingPrice);
        destSelect.appendChild(opt);
    });
    const noneOpt = document.createElement("option");
    noneOpt.value = "none"; noneOpt.textContent = "No package - destination only";
    pkgSelect.appendChild(noneOpt);
    PACKAGES.forEach(function (p) {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.name + " - " + formatINR(p.price) + " (" + p.discount + "% off)";
        pkgSelect.appendChild(opt);
    });

    /* ----- Helpers ----- */
    function getSelectedPackage() {
        const pkgId = pkgSelect.value;
        if (!pkgId || pkgId === "none") return null;
        return getPackageById(pkgId);
    }

    function getSelectedPayment() {
        const checked = document.querySelector("input[name='paymentMethod']:checked");
        return checked ? checked.value : "UPI";
    }

    function travellers() {
        return Math.max(1, parseInt(travellersInput.value, 10) || 1);
    }

    function recalc() {
        const pkg = getSelectedPackage();
        const dest = getDestinationById(destSelect.value);
        currentPrice = pkg ? pkg.price : (dest ? dest.startingPrice : 0);
        const t = travellers();
        const subtotal = currentPrice * t;
        const discount = appliedCoupon ? computeDiscount(appliedCoupon, subtotal) : 0;

        ppEl.textContent = formatINR(currentPrice);
        subEl.textContent = formatINR(subtotal);
        discEl.textContent = "-" + formatINR(discount);
        if (discRow) discRow.style.display = discount > 0 ? "" : "none";
        couponLabel.textContent = appliedCoupon ? appliedCoupon.code + " (" + appliedCoupon.coupon.label + ")" : "-";
        totalEl.textContent = formatINR(Math.max(0, subtotal - discount));

        // summary sidebar
        sumTravellers.textContent = t;
        sumDest.textContent = destSelect.selectedIndex >= 0 ? destSelect.options[destSelect.selectedIndex].text.split(" - ")[0] : "-";
        sumPkg.textContent = pkg ? pkg.name : "Custom trip";
        sumDates.textContent = dateInput.value ? dateInput.value + (returnDateInput.value ? " → " + returnDateInput.value : "") : "-";
    }

    function computeDiscount(c, subtotal) {
        if (c.coupon.type === "percent") return Math.round(subtotal * c.coupon.value / 100);
        return Math.min(c.coupon.value, subtotal);
    }

    /* ----- Step navigation ----- */
    function goToStep(n) {
        currentStep = n;
        steps.forEach(function (s, i) {
            s.classList.toggle("active", i + 1 === n);
            s.classList.toggle("done", i + 1 < n);
        });
        panels.forEach(function (p, i) {
            p.classList.toggle("active", i + 1 === n);
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll("[data-step-next]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            if (validateStep(currentStep)) goToStep(currentStep + 1);
        });
    });
    document.querySelectorAll("[data-step-prev]").forEach(function (btn) {
        btn.addEventListener("click", function () { goToStep(currentStep - 1); });
    });

    /* ----- Per-step validation ----- */
    function validateStep(step) {
        let valid = true;
        function check(field, ok, msg) {
            if (!ok) { showFieldError(field, msg); valid = false; }
            else clearFieldError(field);
        }

        if (step === 1) {
            check(destSelect, Validator.isRequired(destSelect.value), "Please select a destination.");
        } else if (step === 2) {
            check(nameInput, Validator.isRequired(nameInput.value.trim()) && Validator.minLength(nameInput.value.trim(), 3), "Please enter your full name.");
            check(emailInput, Validator.isEmail(emailInput.value), "Please enter a valid email address.");
            check(mobileInput, Validator.isMobile(mobileInput.value), "Please enter a valid 10-digit mobile number.");
        } else if (step === 3) {
            check(dateInput, Validator.isDateFuture(dateInput.value), "Please select a valid future travel date.");
            const t = parseInt(travellersInput.value, 10);
            check(travellersInput, !isNaN(t) && t >= 1 && t <= 20, "Travellers must be between 1 and 20.");
            if (returnDateInput.value && dateInput.value && returnDateInput.value <= dateInput.value) {
                showFieldError(returnDateInput, "Return date must be after travel date.");
                valid = false;
            } else {
                clearFieldError(returnDateInput);
            }
        } else if (step === 4) {
            // price step - nothing mandatory
        } else if (step === 5) {
            // payment - radio always has default; ensure one checked
            const checked = document.querySelector("input[name='paymentMethod']:checked");
            if (!checked) { showToast("Please select a payment method.", "warning"); valid = false; }
        }
        if (!valid) showToast("Please fix the highlighted fields.", "warning");
        return valid;
    }

    /* ----- Coupon ----- */
    applyCouponBtn.addEventListener("click", function () {
        const code = couponInput.value.trim().toUpperCase();
        if (!code) { showToast("Enter a coupon code first.", "warning"); return; }
        if (COUPONS[code]) {
            appliedCoupon = { code: code, coupon: COUPONS[code] };
            couponInput.classList.remove("is-invalid");
            showToast("Coupon " + code + " applied! " + COUPONS[code].label + " off.", "success");
        } else {
            appliedCoupon = null;
            couponInput.classList.add("is-invalid");
            showToast("Invalid coupon code. Try WELCOME10, TRAVEL500 or GOVIBEZ20.", "danger");
        }
        recalc();
    });
    couponInput.addEventListener("input", function () {
        appliedCoupon = null;
        couponInput.classList.remove("is-invalid");
        recalc();
    });

    /* ----- Live price updates ----- */
    [destSelect, pkgSelect, travellersInput, dateInput, returnDateInput].forEach(function (el) {
        el.addEventListener("change", recalc);
        el.addEventListener("input", recalc);
    });

    /* ----- Pre-fill from URL ----- */
    const params = new URLSearchParams(window.location.search);
    const pkgParam = params.get("pkg");
    const destParam = params.get("dest");
    if (pkgParam) {
        const pkg = getPackageById(pkgParam);
        if (pkg) {
            pkgSelect.value = pkg.id;
            const matchDest = DESTINATIONS.find(function (d) { return d.name === pkg.destination; });
            if (matchDest) destSelect.value = matchDest.id;
        }
    } else if (destParam) {
        const dest = getDestinationById(destParam);
        if (dest) {
            destSelect.value = dest.id;
            const matchPkg = PACKAGES.find(function (p) { return p.destination === dest.name; });
            if (matchPkg) pkgSelect.value = matchPkg.id;
        }
    }
    // Extra params from hero search: date, ret, travellers
    if (params.get("date")) dateInput.value = params.get("date");
    if (params.get("ret")) returnDateInput.value = params.get("ret");
    if (params.get("travellers")) travellersInput.value = params.get("travellers");
    // If logged in, prefill traveller info
    const session = Auth.getSession ? Auth.getSession() : null;
    if (session) {
        nameInput.value = session.name || "";
        emailInput.value = session.email || "";
        mobileInput.value = session.mobile || "";
    }
    recalc();

    /* ----- Final submit (step 5 -> 6) ----- */
    document.getElementById("payNowBtn").addEventListener("click", function () {
        if (!validateStep(5)) return;

        const pkg = getSelectedPackage();
        const dest = getDestinationById(destSelect.value);
        const subtotal = currentPrice * travellers();
        const discount = appliedCoupon ? computeDiscount(appliedCoupon, subtotal) : 0;

        lastBooking = Booking.createBooking({
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            mobile: mobileInput.value.trim(),
            destination: dest ? dest.name : destSelect.options[destSelect.selectedIndex].text.split(" - ")[0],
            packageId: pkg ? pkg.id : null,
            packageName: pkg ? pkg.name : null,
            travelDate: dateInput.value,
            returnDate: returnDateInput.value || null,
            travellers: travellersInput.value,
            pricePerPerson: currentPrice,
            discount: discount,
            coupon: appliedCoupon ? appliedCoupon.code : null,
            paymentMethod: getSelectedPayment()
        });

        // Fill confirmation step
        confirmId.textContent = lastBooking.id;
        confirmDest.textContent = lastBooking.destination;
        confirmPkg.textContent = lastBooking.packageName || "Custom trip";
        confirmDates.textContent = lastBooking.travelDate + (lastBooking.returnDate ? " → " + lastBooking.returnDate : "");
        confirmTravellers.textContent = lastBooking.travellers;
        confirmPayment.textContent = lastBooking.paymentMethod;
        confirmTotal.textContent = formatINR(lastBooking.totalAmount);

        // Mark all steps done and show confirmation panel (panel index 5)
        steps.forEach(function (s) { s.classList.add("done"); s.classList.remove("active"); });
        panels.forEach(function (p, i) { p.classList.toggle("active", i === 5); });
        confirmBox.classList.remove("d-none");
        confirmBox.scrollIntoView({ behavior: "smooth", block: "center" });
        showToast("Booking confirmed! ID: " + lastBooking.id, "success");

        Booking.renderBookingsTable("bookingHistoryTable");
        Booking.renderBookingsTable("accountBookingsTable");
    });

    /* ----- Confirmation actions ----- */
    document.getElementById("downloadReceiptBtn").addEventListener("click", function () {
        if (lastBooking) Receipt.download(lastBooking);
    });
    document.getElementById("printReceiptBtn").addEventListener("click", function () {
        if (lastBooking) Receipt.print(lastBooking);
    });
    document.getElementById("bookAnotherBtn").addEventListener("click", function () {
        confirmBox.classList.add("d-none");
        form.reset();
        appliedCoupon = null;
        couponInput.value = "";
        pkgSelect.value = "none";
        paymentRadios.forEach(function (r) { if (r.value === "UPI") r.checked = true; });
        recalc();
        goToStep(1);
    });

    Booking.renderBookingsTable("bookingHistoryTable");
});

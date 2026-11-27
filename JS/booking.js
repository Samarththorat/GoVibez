/* ============================================================
   GoVibez - Booking System (demo, LocalStorage based)
   ============================================================ */

const Booking = {
    BOOKINGS_KEY: "cc_bookings",

    /* ---------- Storage ---------- */
    getBookings: function () {
        try {
            return JSON.parse(localStorage.getItem(this.BOOKINGS_KEY)) || [];
        } catch (e) {
            return [];
        }
    },

    saveBookings: function (bookings) {
        localStorage.setItem(this.BOOKINGS_KEY, JSON.stringify(bookings));
    },

    /* ---------- Booking ID ---------- */
    generateBookingId: function () {
        const rand = Math.floor(100000 + Math.random() * 900000);
        return "GV-" + new Date().getFullYear() + "-" + rand;
    },

    /* ---------- Create booking ---------- */
    createBooking: function (data) {
        const bookings = this.getBookings();
        const booking = {
            id: this.generateBookingId(),
            name: data.name,
            email: data.email,
            mobile: data.mobile,
            destination: data.destination,
            packageId: data.packageId || null,
            packageName: data.packageName || null,
            travelDate: data.travelDate,
            travellers: Number(data.travellers),
            pricePerPerson: Number(data.pricePerPerson),
            totalAmount: Number(data.pricePerPerson) * Number(data.travellers),
            status: "Confirmed",
            createdAt: new Date().toISOString()
        };
        bookings.unshift(booking); // newest first
        this.saveBookings(bookings);
        return booking;
    },

    /* ---------- Recently viewed destinations ---------- */
    addRecentlyViewed: function (destinationId) {
        let viewed = [];
        try {
            viewed = JSON.parse(localStorage.getItem("cc_recent")) || [];
        } catch (e) {
            viewed = [];
        }
        viewed = viewed.filter(function (id) { return id !== destinationId; });
        viewed.unshift(destinationId);
        viewed = viewed.slice(0, 4); // keep last 4
        localStorage.setItem("cc_recent", JSON.stringify(viewed));
    },

    getRecentlyViewed: function () {
        try {
            return JSON.parse(localStorage.getItem("cc_recent")) || [];
        } catch (e) {
            return [];
        }
    },

    /* ---------- Render booking history table ---------- */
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

        let rows = "";
        bookings.forEach(function (b) {
            const date = new Date(b.createdAt).toLocaleDateString("en-IN", {
                day: "numeric", month: "short", year: "numeric"
            });
            rows +=
                "<tr>" +
                "<td><strong>" + escapeHtml(b.id) + "</strong><br><small class='text-muted'>" + date + "</small></td>" +
                "<td>" + escapeHtml(b.destination) + (b.packageName ? "<br><small class='text-muted'>" + escapeHtml(b.packageName) + "</small>" : "") + "</td>" +
                "<td>" + escapeHtml(b.travelDate) + "</td>" +
                "<td>" + b.travellers + "</td>" +
                "<td>₹" + Number(b.totalAmount).toLocaleString("en-IN") + "</td>" +
                "<td><span class='badge bg-success'>" + escapeHtml(b.status) + "</span></td>" +
                "</tr>";
        });

        container.innerHTML =
            "<div class='table-responsive'><table class='table table-hover align-middle'>" +
            "<thead class='table-light'><tr>" +
            "<th>Booking ID</th><th>Destination</th><th>Travel Date</th>" +
            "<th>Travellers</th><th>Total</th><th>Status</th>" +
            "</tr></thead><tbody>" + rows + "</tbody></table></div>";
    }
};

/* ============================================================
   Booking form wiring (booking.html)
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("bookingForm");
    if (!form) {
        // Still render history if present (e.g. booking.html section)
        Booking.renderBookingsTable("bookingHistoryTable");
        return;
    }

    const destSelect = document.getElementById("bookingDestination");
    const pkgSelect = document.getElementById("bookingPackage");
    const dateInput = document.getElementById("bookingDate");
    const travellersInput = document.getElementById("bookingTravellers");
    const pricePerPersonEl = document.getElementById("pricePerPerson");
    const totalAmountEl = document.getElementById("totalAmount");
    const successBox = document.getElementById("bookingSuccess");
    const bookingIdEl = document.getElementById("bookingIdDisplay");
    const successDestination = document.getElementById("successDestination");
    const successPackage = document.getElementById("successPackage");
    const successDate = document.getElementById("successDate");
    const successTravellers = document.getElementById("successTravellers");
    const totalAmountSuccess = document.getElementById("totalAmountSuccess");
    const summaryTravellersBox = document.getElementById("summaryTravellers");

    // Minimum date = today
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);

    // Populate destination select
    DESTINATIONS.forEach(function (d) {
        const opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = d.name + " (" + d.state + ")";
        destSelect.appendChild(opt);
    });

    // Populate package select
    PACKAGES.forEach(function (p) {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.name + " - ₹" + p.price.toLocaleString("en-IN");
        pkgSelect.appendChild(opt);
    });

    let currentPrice = 0;

    function getSelectedPackage() {
        const pkgId = pkgSelect.value;
        if (!pkgId || pkgId === "none") return null; // destination-only booking
        return getPackageById(pkgId);
    }

    function updatePrice() {
        const pkg = getSelectedPackage();
        const dest = getDestinationById(destSelect.value);
        currentPrice = pkg ? pkg.price : (dest ? dest.startingPrice : 0);
        const travellers = Math.max(1, parseInt(travellersInput.value) || 1);
        pricePerPersonEl.textContent = "₹" + currentPrice.toLocaleString("en-IN");
        totalAmountEl.textContent = "₹" + (currentPrice * travellers).toLocaleString("en-IN");
        if (summaryTravellersBox) summaryTravellersBox.textContent = travellers;
    }

    destSelect.addEventListener("change", updatePrice);
    pkgSelect.addEventListener("change", updatePrice);
    travellersInput.addEventListener("input", updatePrice);
    dateInput.addEventListener("change", updatePrice);

    // Pre-fill from URL params: ?pkg=pkg-goa  or  ?dest=goa
    const params = new URLSearchParams(window.location.search);
    const pkgParam = params.get("pkg");
    const destParam = params.get("dest");

    if (pkgParam) {
        const pkg = getPackageById(pkgParam);
        if (pkg) {
            pkgSelect.value = pkg.id;
            // select matching destination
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
    updatePrice();

    // Submit
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("bookingName");
        const email = document.getElementById("bookingEmail");
        const mobile = document.getElementById("bookingMobile");
        const travellers = travellersInput;

        let valid = true;
        function check(field, ok, msg) {
            if (!ok) { showFieldError(field, msg); valid = false; }
            else clearFieldError(field);
        }

        check(name, Validator.isRequired(name.value) && Validator.minLength(name.value.trim(), 3), "Please enter your full name (min 3 characters).");
        check(email, Validator.isEmail(email.value), "Please enter a valid email address.");
        check(mobile, Validator.isMobile(mobile.value), "Please enter a valid 10-digit mobile number.");
        check(dateInput, Validator.isDateFuture(dateInput.value), "Please select a valid future travel date.");
        check(destSelect, Validator.isRequired(destSelect.value), "Please select a destination.");
        const travCount = parseInt(travellers.value, 10);
        check(travellers, !isNaN(travCount) && travCount >= 1 && travCount <= 20, "Travellers must be between 1 and 20.");

        if (!valid) {
            showToast("Please fix the highlighted fields.", "warning");
            return;
        }

        const pkg = getSelectedPackage();
        const booking = Booking.createBooking({
            name: name.value.trim(),
            email: email.value.trim(),
            mobile: mobile.value.trim(),
            destination: destSelect.options[destSelect.selectedIndex].text.split(" (")[0],
            packageId: pkg ? pkg.id : null,
            packageName: pkg ? pkg.name : null,
            travelDate: dateInput.value,
            travellers: travellers.value,
            pricePerPerson: currentPrice
        });

        bookingIdEl.textContent = booking.id;
        successDestination.textContent = booking.destination;
        successPackage.textContent = booking.packageName || "Destination only (custom trip)";
        successDate.textContent = booking.travelDate;
        successTravellers.textContent = booking.travellers;
        totalAmountSuccess.textContent = "₹" + booking.totalAmount.toLocaleString("en-IN");
        successBox.classList.remove("d-none");
        form.classList.add("d-none");
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
        showToast("Booking confirmed! ID: " + booking.id, "success");

        // Refresh history table if present
        Booking.renderBookingsTable("bookingHistoryTable");
    });

    // "Book Another Trip" button
    const bookAnother = document.getElementById("bookAnotherBtn");
    if (bookAnother) {
        bookAnother.addEventListener("click", function () {
            form.reset();
            form.classList.remove("d-none");
            successBox.classList.add("d-none");
            updatePrice();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Render booking history on booking page too
    Booking.renderBookingsTable("bookingHistoryTable");
});

/* Render "recently viewed" destination cards into a container */
function renderRecentlyViewed(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const ids = Booking.getRecentlyViewed();
    if (ids.length === 0) {
        container.innerHTML = "";
        return;
    }
    let html = "";
    ids.forEach(function (id) {
        const d = getDestinationById(id);
        if (!d) return;
        html +=
            "<div class='col-6 col-md-3 mb-3'>" +
            "<a href='booking.html?dest=" + d.id + "' class='text-decoration-none'>" +
            "<div class='card travel-card'>" +
            "<div class='card-img-wrap'><img src='" + d.image + "' class='card-img-top' alt='" + d.name + "' loading='lazy'></div>" +
            "<div class='card-body p-2 text-center'>" +
            "<h6 class='card-title mb-0 text-dark'>" + d.name + "</h6>" +
            "</div></div></a></div>";
    });
    container.innerHTML = html;
}

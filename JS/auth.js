/* ============================================================
   GoVibez - Authentication (demo, LocalStorage based)
   NOTE: This is for demonstration only. Passwords are stored
   as plain text in LocalStorage - DO NOT use in production.
   Replace with a secure backend / hashing before going live.
   ============================================================ */

const Auth = {
    USERS_KEY: "cc_users",
    SESSION_KEY: "cc_session",

    /* ---------- User storage ---------- */

    getUsers: function () {
        try {
            return JSON.parse(localStorage.getItem(this.USERS_KEY)) || [];
        } catch (e) {
            return [];
        }
    },

    saveUsers: function (users) {
        localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    },

    findUserByEmail: function (email) {
        const users = this.getUsers();
        return users.find(function (u) {
            return u.email.toLowerCase() === String(email).trim().toLowerCase();
        }) || null;
    },

    /* ---------- Signup ---------- */
    signup: function (name, email, mobile, password) {
        if (this.findUserByEmail(email)) {
            return { success: false, message: "An account with this email already exists. Please login instead." };
        }
        const users = this.getUsers();
        const user = {
            id: "user-" + Date.now(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            mobile: mobile.trim(),
            password: password // demo only - never store plain passwords in production
        };
        users.push(user);
        this.saveUsers(users);
        return { success: true, message: "Account created successfully! Please login." };
    },

    /* ---------- Login ---------- */
    login: function (email, password) {
        const user = this.findUserByEmail(email);
        if (!user) {
            return { success: false, message: "No account found with this email. Please signup first." };
        }
        if (user.password !== password) {
            return { success: false, message: "Incorrect password. Please try again." };
        }
        // Store session (without password)
        const session = { id: user.id, name: user.name, email: user.email, mobile: user.mobile };
        localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
        return { success: true, message: "Login successful! Welcome, " + user.name };
    },

    /* ---------- Session ---------- */
    getSession: function () {
        try {
            return JSON.parse(localStorage.getItem(this.SESSION_KEY));
        } catch (e) {
            return null;
        }
    },

    isLoggedIn: function () {
        return this.getSession() !== null;
    },

    logout: function () {
        localStorage.removeItem(this.SESSION_KEY);
    },

    /* ---------- Navbar user UI ---------- */
    renderNavUser: function () {
        const container = document.getElementById("navUserArea");
        if (!container) return;
        const session = this.getSession();
        if (session) {
            container.innerHTML =
                '<div class="dropdown">' +
                '<button class="btn btn-light dropdown-toggle ms-lg-3" type="button" data-bs-toggle="dropdown">' +
                '<i class="fa-solid fa-user me-1"></i>' + escapeHtml(session.name.split(" ")[0]) +
                '</button>' +
                '<ul class="dropdown-menu dropdown-menu-end">' +
                '<li><a class="dropdown-item" href="account.html"><i class="fa-solid fa-user me-2"></i>My Account</a></li>' +
                '<li><a class="dropdown-item" href="booking.html"><i class="fa-solid fa-ticket me-2"></i>My Bookings</a></li>' +
                '<li><hr class="dropdown-divider"></li>' +
                '<li><a class="dropdown-item text-danger" href="#" id="logoutLink"><i class="fa-solid fa-right-from-bracket me-2"></i>Logout</a></li>' +
                '</ul></div>';
            document.getElementById("logoutLink").addEventListener("click", function (e) {
                e.preventDefault();
                Auth.logout();
                showToast("You have been logged out.", "info");
                setTimeout(function () { window.location.href = "index.html"; }, 600);
            });
        } else {
            container.innerHTML =
                '<a href="login.html" class="btn btn-light ms-lg-2">Login</a>' +
                '<a href="signup.html" class="btn btn-warning ms-lg-2">Signup</a>';
        }
    }
};

/* Small HTML escape helper used by auth UI */
function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

/* Run on every page load */
document.addEventListener("DOMContentLoaded", function () {
    Auth.renderNavUser();
});

/* ============================================================
   GoVibez - Travel Recommendation Quiz
   3 quick questions -> suggested destination
   ============================================================ */

const Quiz = {
    answers: {},

    init: function () {
        const quizBox = document.getElementById("travelQuiz");
        if (!quizBox) return;

        const bindOption = function (opt, group, next) {
            const pick = function () {
                document.querySelectorAll("[data-quiz='" + group + "']").forEach(function (o) { o.classList.remove("selected"); });
                opt.classList.add("selected");
                Quiz.answers[group] = opt.getAttribute("data-value");
                next();
            };
            opt.addEventListener("click", pick);
            opt.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); }
            });
        };

        // Question 1: vibe
        document.querySelectorAll("[data-quiz='vibe']").forEach(function (opt) {
            bindOption(opt, "vibe", function () { Quiz.showQuestion(2); });
        });

        // Question 2: activity preference
        document.querySelectorAll("[data-quiz='activity']").forEach(function (opt) {
            bindOption(opt, "activity", function () { Quiz.showQuestion(3); });
        });

        // Question 3: companions
        document.querySelectorAll("[data-quiz='companions']").forEach(function (opt) {
            bindOption(opt, "companions", function () { Quiz.showResult(); });
        });
    },

    showQuestion: function (n) {
        document.querySelectorAll(".quiz-step").forEach(function (s) {
            s.classList.toggle("d-none", parseInt(s.getAttribute("data-step")) !== n);
        });
    },

    recommend: function () {
        const a = Quiz.answers;
        // Score destinations by matching category & vibe
        const vibeMap = {
            beach: ["goa", "andaman"],
            mountains: ["manali", "kashmir", "ladakh", "ooty"],
            heritage: ["agra", "jaipur", "udaipur", "jaisalmer"],
            spiritual: ["rishikesh", "varanasi", "amritsar"],
            nature: ["kerala", "ooty", "kutch"]
        };
        const actBonus = {
            adventure: ["ladakh", "manali", "rishikesh", "andaman"],
            relaxation: ["kerala", "goa", "ooty", "kashmir"],
            culture: ["jaipur", "varanasi", "amritsar", "udaipur"],
            food: ["goa", "jaipur", "varanasi", "amritsar"]
        };

        let best = null, bestScore = -1;
        DESTINATIONS.forEach(function (d) {
            let score = 0;
            if (vibeMap[a.vibe] && vibeMap[a.vibe].indexOf(d.id) > -1) score += 3;
            if (a.activity && actBonus[a.activity] && actBonus[a.activity].indexOf(d.id) > -1) score += 2;
            if (a.companions === "family" && ["goa", "jaipur", "kerala", "ooty"].indexOf(d.id) > -1) score += 1;
            if (a.companions === "solo" && ["rishikesh", "varanasi", "manali", "kashmir"].indexOf(d.id) > -1) score += 1;
            if (a.companions === "couple" && ["kerala", "goa", "udaipur", "kashmir"].indexOf(d.id) > -1) score += 1;
            score += d.rating * 0.1;
            if (score > bestScore) { bestScore = score; best = d; }
        });
        return best;
    },

    showResult: function () {
        const d = this.recommend();
        const box = document.getElementById("quizResult");
        if (!d || !box) return;
        box.classList.remove("d-none");
        box.innerHTML =
            "<div class='card travel-card'>" +
            "<div class='card-img-wrap'><img src='" + d.image + "' class='card-img-top' alt='" + d.name + "' loading='lazy' decoding='async'></div>" +
            "<div class='card-body text-center'>" +
            "<span class='badge badge-cat mb-2'>" + d.category.toUpperCase() + "</span>" +
            "<h5 class='fw-bold'>" + escapeHtml(d.name) + "</h5>" +
            "<p class='text-muted small'>" + escapeHtml(d.description) + "</p>" +
            "<div class='stars mb-2'>" + "&#9733;".repeat(Math.round(d.rating)) + "</div>" +
            "<p class='mb-2'><strong>From " + formatINR(d.startingPrice) + "/person</strong></p>" +
            "<a href='destination-details.html?id=" + d.id + "' class='btn btn-primary w-100'>View Details</a>" +
            "</div></div>";
    }
};

document.addEventListener("DOMContentLoaded", function () {
    Quiz.init();
});

/* ============================================================
   GoVibez - Travel Budget Calculator
   Estimates trip cost: package/hotel per person + daily spending
   ============================================================ */

const BudgetCalc = {
    init: function () {
        const form = document.getElementById("budgetForm");
        if (!form) return;

        const destSelect = document.getElementById("calcDestination");
        const daysInput = document.getElementById("calcDays");
        const peopleInput = document.getElementById("calcPeople");
        const staySelect = document.getElementById("calcStay");
        const foodSelect = document.getElementById("calcFood");
        const transportSelect = document.getElementById("calcTransport");

        // Populate destinations
        DESTINATIONS.forEach(function (d) {
            const opt = document.createElement("option");
            opt.value = d.id;
            opt.textContent = d.name;
            destSelect.appendChild(opt);
        });

        function calculate() {
            const dest = getDestinationById(destSelect.value);
            const days = Math.max(1, parseInt(daysInput.value) || 1);
            const people = Math.max(1, parseInt(peopleInput.value) || 1);

            // Stay cost per person per night
            const stayRates = { budget: 1200, standard: 2500, luxury: 6000 };
            const stay = stayRates[staySelect.value] || 2500;

            // Food per person per day
            const foodRates = { basic: 500, standard: 1000, premium: 2000 };
            const food = foodRates[foodSelect.value] || 1000;

            // Local transport per person per day
            const transRates = { public: 200, private: 800, none: 0 };
            const trans = transRates[transportSelect.value] || 200;

            const nights = Math.max(0, days - 1);
            const stayCost = stay * nights * people;
            const foodCost = food * days * people;
            const transCost = trans * days * people;
            const activities = 500 * days * people; // estimate
            const misc = 300 * days * people;       // estimate
            const destStart = dest ? dest.startingPrice : 0;

            const total = stayCost + foodCost + transCost + activities + misc + destStart * people * 0; // destStart is per-person package-ish base; include once per person
            const grandTotal = stayCost + foodCost + transCost + activities + misc + destStart * people;

            document.getElementById("calcStayCost").textContent = formatINR(stayCost);
            document.getElementById("calcFoodCost").textContent = formatINR(foodCost);
            document.getElementById("calcTransCost").textContent = formatINR(transCost);
            document.getElementById("calcActivityCost").textContent = formatINR(activities + misc);
            document.getElementById("calcDestCost").textContent = formatINR(destStart * people);
            document.getElementById("calcTotal").textContent = formatINR(grandTotal);
        }

        [destSelect, daysInput, peopleInput, staySelect, foodSelect, transportSelect]
            .forEach(function (el) { el.addEventListener("input", calculate); el.addEventListener("change", calculate); });

        calculate();
    }
};

document.addEventListener("DOMContentLoaded", function () {
    BudgetCalc.init();
});

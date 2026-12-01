/* ============================================================
   GoVibez - Booking Receipt (printable + downloadable)
   ============================================================ */

const Receipt = {

    /* Build receipt HTML string for a booking object */
    buildHTML: function (b) {
        const date = new Date(b.createdAt).toLocaleDateString("en-IN", {
            day: "numeric", month: "long", year: "numeric"
        });
        return "<!DOCTYPE html><html><head><meta charset='UTF-8'>" +
            "<title>Booking Receipt " + b.id + "</title>" +
            "<style>body{font-family:Arial,sans-serif;max-width:640px;margin:30px auto;color:#1e293b;padding:0 20px;}" +
            ".head{text-align:center;border-bottom:3px solid #1450a8;padding-bottom:15px;margin-bottom:20px;}" +
            ".head h1{color:#1450a8;margin:0;font-size:26px;}" +
            ".head p{margin:4px 0;color:#64748b;font-size:13px;}" +
            "table{width:100%;border-collapse:collapse;margin:15px 0;}" +
            "td,th{padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:left;font-size:14px;}" +
            "th{background:#f1f5f9;width:40%;}" +
            ".total{font-size:18px;font-weight:bold;color:#16a34a;}" +
            ".foot{text-align:center;margin-top:25px;font-size:12px;color:#64748b;border-top:1px solid #e2e8f0;padding-top:15px;}" +
            ".badge{display:inline-block;background:#eaf1fb;color:#1450a8;padding:3px 12px;border-radius:12px;font-weight:bold;font-size:12px;}" +
            "</style></head><body>" +
            "<div class='head'><h1>GoVibez Travel</h1><p>Booking Receipt</p>" +
            "<span class='badge'>" + b.status + "</span></div>" +
            "<table>" +
            "<tr><th>Booking ID</th><td>" + b.id + "</td></tr>" +
            "<tr><th>Booked On</th><td>" + date + "</td></tr>" +
            "<tr><th>Customer Name</th><td>" + escapeHtml(b.name) + "</td></tr>" +
            "<tr><th>Email</th><td>" + escapeHtml(b.email) + "</td></tr>" +
            "<tr><th>Mobile</th><td>" + escapeHtml(b.mobile) + "</td></tr>" +
            "<tr><th>Destination</th><td>" + escapeHtml(b.destination) + "</td></tr>" +
            "<tr><th>Package</th><td>" + escapeHtml(b.packageName || "Custom trip") + "</td></tr>" +
            "<tr><th>Travel Date</th><td>" + b.travelDate + "</td></tr>" +
            "<tr><th>Travellers</th><td>" + b.travellers + "</td></tr>" +
            "<tr><th>Price per Person</th><td>₹" + Number(b.pricePerPerson).toLocaleString("en-IN") + "</td></tr>" +
            (b.discount ? "<tr><th>Discount Applied</th><td>-₹" + Number(b.discount).toLocaleString("en-IN") + "</td></tr>" : "") +
            (b.coupon ? "<tr><th>Coupon Code</th><td>" + escapeHtml(b.coupon) + "</td></tr>" : "") +
            "<tr><th class='total'>Total Amount</th><td class='total'>₹" + Number(b.totalAmount).toLocaleString("en-IN") + "</td></tr>" +
            "</table>" +
            "<div class='foot'>Thank you for choosing GoVibez!<br>Demo booking - no real payment was processed.<br>support@govibez.com | +91 98765 43210</div>" +
            "</body></html>";
    },

    /* Download receipt as an .html file */
    download: function (b) {
        const html = this.buildHTML(b);
        const blob = new Blob([html], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "GoVibez-Receipt-" + b.id + ".html";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("Receipt downloaded!", "success");
    },

    /* Open receipt in a new window for printing */
    print: function (b) {
        const html = this.buildHTML(b);
        const win = window.open("", "_blank");
        if (!win) { showToast("Popup blocked. Please allow popups to print receipt.", "warning"); return; }
        win.document.write(html);
        win.document.close();
        win.focus();
        setTimeout(function () { win.print(); }, 400);
    }
};

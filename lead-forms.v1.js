/* Lead capture: permit checklist download (Netlify form "checklist") and
   cost calculator estimate request (posts to Netlify form "quote").
   Renders into empty server-rendered slots after load, so React hydration is untouched. */
(function () {
  var PDF = "/downloads/conway-faulkner-county-metal-building-permit-checklist.pdf";
  var css = ".lead-slot:empty{display:none}.lead-card{background:#fff;border:1px solid var(--line,#d9dee2);border-left:4px solid var(--copper-d,#9a4a26);border-radius:16px;padding:18px 20px;margin:22px 0;max-width:46rem}" +
    ".lead-card h2{font-size:1.15rem;margin:0 0 6px}.lead-card p{margin:0 0 10px;color:#3b4a56}.lead-card .lead-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0}" +
    ".lead-card label{display:flex;flex-direction:column;font-size:.9rem;font-weight:600;gap:4px;color:#1d2a33}.lead-card input,.lead-card select{font:inherit;font-weight:400;padding:10px 12px;border:1px solid #b9c2c9;border-radius:10px;min-height:44px;width:100%;box-sizing:border-box;background:#fff}" +
    ".lead-card .lead-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}.lead-card .lead-check{flex-direction:row;align-items:flex-start;gap:8px;font-weight:400;font-size:.82rem;color:#3b4a56;margin:8px 0}.lead-card .lead-check input{width:auto;min-height:0;margin-top:3px}" +
    ".lead-card .btn{margin-top:6px}.lead-card .lead-fine{font-size:.8rem;color:#5a6873;margin:8px 0 0}.lead-card .lead-msg{font-size:.9rem;margin:8px 0 0}.lead-card .lead-msg.err{color:#a3261b}.lead-card .lead-est{background:#f5f7f8;border-radius:12px;padding:12px 14px;margin:10px 0;font-size:.92rem}.lead-card .lead-est ul{margin:6px 0 0;padding-left:1.1rem}" +
    ".lead-card .lead-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}@media (max-width:560px){.lead-card .lead-row{grid-template-columns:1fr}.lead-card{padding:16px}}@media print{.lead-card form,.lead-card .no-print{display:none}}";
  function addCss() { if (document.getElementById("lead-css")) return; var s = document.createElement("style"); s.id = "lead-css"; s.textContent = css; document.head.appendChild(s); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function post(data) {
    var body = new URLSearchParams(); Object.keys(data).forEach(function (k) { body.append(k, data[k] == null ? "" : String(data[k])); });
    return fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r; });
  }
  function emailOk(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
  var uid = 0;

  function checklist(slot) {
    if (slot.querySelector(".lead-card")) return; var id = "cl" + (++uid);
    slot.innerHTML = '<section class="lead-card" aria-labelledby="' + id + 'h"><h2 id="' + id + 'h">Free PDF: Conway &amp; Faulkner County Metal Building Permit Checklist</h2>' +
      '<p>A printable 3-page checklist covering city vs. county rules, the 90 mph engineering and foundation requirements, site plan, inspections, floodplain and licensing, with links to every official source. Enter your name and email to download it.</p>' +
      '<form novalidate><div class="lead-row"><label>Name<input name="name" autocomplete="name" required maxlength="80"></label><label>Email<input name="email" type="email" autocomplete="email" required maxlength="120"></label></div>' +
      '<label class="lead-hp" aria-hidden="true">Company website<input name="company_website" tabindex="-1" autocomplete="off"></label>' +
      '<div class="lead-actions"><button class="btn btn-copper" type="submit">Get the free checklist</button></div>' +
      '<p class="lead-fine">We use your email only to send project resources and won\u2019t sell it. See the <a href="/privacy/">privacy policy</a>.</p><p class="lead-msg" role="status" aria-live="polite"></p></form></section>';
    var f = slot.querySelector("form"), msg = slot.querySelector(".lead-msg");
    f.addEventListener("submit", function (e) {
      e.preventDefault(); if (f.dataset.sending) return;
      var n = f.elements.name.value.trim(), m = f.elements.email.value.trim();
      msg.className = "lead-msg err";
      if (!n) { msg.textContent = "Please enter your name."; f.elements.name.focus(); return; }
      if (!emailOk(m)) { msg.textContent = "Please enter a valid email address."; f.elements.email.focus(); return; }
      f.dataset.sending = "1"; msg.className = "lead-msg"; msg.textContent = "Sending\u2026";
      var done = function (ok) {
        slot.querySelector(".lead-card").innerHTML = '<h2>Your checklist is ready</h2><p>' + (ok ? "Thanks, " + esc(n) + ". " : "") + 'Download or print it below. It summarizes official rules as of December 2026, so confirm with the permit office before you build.</p>' +
          '<div class="lead-actions"><a class="btn btn-copper" href="' + PDF + '" download>Download the PDF checklist</a><a href="/contact/">Ready for quotes? Get matched with a local builder</a></div>';
      };
      post({ "form-name": "checklist", name: n, email: m, company_website: f.elements.company_website.value, source_page: location.pathname })
        .then(function () { done(true); }).catch(function () { done(false); });
    });
  }

  function calcState() {
    var panel = document.querySelector(".calc-layout form"), out = { inputs: [], lines: [] };
    if (panel) panel.querySelectorAll("label").forEach(function (l) {
      var c = l.querySelector("input,select"); if (!c) return;
      var name = (l.childNodes[0] && l.childNodes[0].textContent || "").trim();
      var val = c.tagName === "SELECT" ? (c.options[c.selectedIndex] || {}).text : c.value;
      out.inputs.push([name, val]);
    });
    var hero = document.querySelector(".result-hero");
    out.range = hero && hero.querySelector(".range") ? hero.querySelector(".range").textContent.replace(/\s+/g, " ").trim() : "";
    var p = hero ? hero.querySelectorAll("p") : []; out.summary = p[0] ? p[0].textContent.replace(/\s+/g, " ").trim() : ""; out.psf = p[1] ? p[1].textContent.replace(/\s+/g, " ").trim() : "";
    document.querySelectorAll(".calc-layout .table-wrap tbody tr").forEach(function (tr) {
      var td = tr.querySelectorAll("td"); if (td.length >= 3) out.lines.push(td[0].textContent.trim() + ": " + td[1].textContent.trim() + " \u2013 " + td[2].textContent.trim());
    });
    return out;
  }
  function get(st, label) { for (var i = 0; i < st.inputs.length; i++) if (st.inputs[i][0].indexOf(label) === 0) return st.inputs[i][1]; return ""; }

  function calc(slot) {
    if (slot.querySelector(".lead-card")) return; var id = "ce" + (++uid);
    slot.innerHTML = '<section class="lead-card" aria-labelledby="' + id + 'h"><h2 id="' + id + 'h">Get a detailed quote for this estimate</h2>' +
      '<p>The range above is a free planning estimate, not a quote. Send your exact inputs and we\u2019ll match you with an independent local builder who serves your area and can follow up with a detailed written quote. Free, no obligation.</p>' +
      '<form novalidate><div class="lead-row"><label>Name<input name="name" autocomplete="name" required maxlength="80"></label><label>Email<input name="email" type="email" autocomplete="email" required maxlength="120"></label></div>' +
      '<div class="lead-row"><label>Phone (optional)<input name="phone" type="tel" autocomplete="tel" maxlength="30"></label><label>Town or ZIP<input name="location" autocomplete="postal-code" maxlength="60" placeholder="e.g. Conway or 72034"></label></div>' +
      '<div class="lead-row"><label>Timeline<select name="timeline"><option value="">Choose one</option><option>As soon as possible</option><option>1\u20133 months</option><option>3\u20136 months</option><option>6\u201312 months</option><option>Just researching</option></select></label><span></span></div>' +
      '<label class="lead-hp" aria-hidden="true">Company website<input name="company_website" tabindex="-1" autocomplete="off"></label>' +
      '<label class="lead-check"><input type="checkbox" name="consent" value="yes"><span>I agree that independent local builders may contact me by phone, text, or email about this request. Consent is not required to purchase anything. See the <a href="/privacy/">privacy policy</a>.</span></label>' +
      '<div class="lead-actions"><button class="btn btn-copper" type="submit">Send my estimate &amp; get matched</button></div><p class="lead-msg" role="status" aria-live="polite"></p></form></section>';
    var f = slot.querySelector("form"), msg = slot.querySelector(".lead-msg");
    f.addEventListener("submit", function (e) {
      e.preventDefault(); if (f.dataset.sending) return;
      var n = f.elements.name.value.trim(), m = f.elements.email.value.trim(), ph = f.elements.phone.value.trim();
      msg.className = "lead-msg err";
      if (!n) { msg.textContent = "Please enter your name."; f.elements.name.focus(); return; }
      if (!emailOk(m)) { msg.textContent = "Please enter a valid email address."; f.elements.email.focus(); return; }
      if (ph && ph.replace(/\D/g, "").length < 7) { msg.textContent = "Please enter a full phone number or leave it blank."; f.elements.phone.focus(); return; }
      if (!f.elements.consent.checked) { msg.textContent = "Please check the box so a builder can contact you."; f.elements.consent.focus(); return; }
      var st = calcState(); f.dataset.sending = "1"; msg.className = "lead-msg"; msg.textContent = "Sending\u2026";
      var size = get(st, "Width") + "\u00d7" + get(st, "Length") + " ft, " + get(st, "Eave") + " ft eave";
      var details = st.inputs.map(function (x) { return x[0] + ": " + x[1]; }).join("; ") + (st.lines.length ? " | Lines: " + st.lines.join("; ") : "");
      var data = { "form-name": "quote", company_website: f.elements.company_website.value, building_type: get(st, "Building type"), size_approx: size, location: f.elements.location.value.trim(),
        timeline: f.elements.timeline.value, budget_range: "", notes: "Sent from the cost calculator. Estimate shown: " + st.range + " (" + st.psf + ")", name: n, phone: ph, email: m, consent: "yes",
        source_page: "/cost-calculator/", calc_estimate: st.range, calc_details: details };
      post(data).then(function () {
        slot.querySelector(".lead-card").innerHTML = '<h2>Sent. Here\u2019s your estimate summary</h2><p>Thanks, ' + esc(n) + '. An independent local builder will follow up by email' + (ph ? " or phone" : "") + ' with questions and a written quote. Save or print this summary to compare bids.</p>' +
          '<div class="lead-est"><strong>' + esc(st.summary) + '</strong><br>Planning estimate: <strong>' + esc(st.range) + '</strong> ' + esc(st.psf) + '<ul>' + st.inputs.map(function (x) { return "<li>" + esc(x[0]) + ": " + esc(x[1]) + "</li>"; }).join("") + '</ul>' +
          (st.lines.length ? '<ul>' + st.lines.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul>' : "") + '<p class="lead-fine">Typical planning range for Conway, AR, not a contractor quote. Site work, engineering, permits, electrical and interior finish can change the total.</p></div>' +
          '<div class="lead-actions no-print"><button class="btn btn-copper" type="button" data-print>Print or save as PDF</button><a href="/blog/">Read the planning guides</a></div>';
        var pb = slot.querySelector("[data-print]"); if (pb) pb.addEventListener("click", function () { window.print(); });
      }).catch(function () {
        delete f.dataset.sending; msg.className = "lead-msg err"; msg.textContent = "Sorry, that didn\u2019t send. Please try again, or use the quote form on the contact page.";
      });
    });
  }

  function init() {
    var a = document.querySelectorAll("[data-checklist-lead]"), b = document.querySelectorAll("[data-calc-lead]");
    if (!a.length && !b.length) return; addCss();
    a.forEach(checklist); b.forEach(calc);
  }
  // Wait for load (and a tick) so React hydration of server-rendered slots is finished first.
  function start() { var n = 0; setTimeout(init, 60); var t = setInterval(function () { init(); if (++n >= 12) clearInterval(t); }, 800); }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);
})();

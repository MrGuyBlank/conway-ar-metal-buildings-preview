/* "builders" Netlify form: validation (quote-guard style), AJAX submit, thank-you, GA4 builder_signup event. */
(function () {
  function bind(f) {
    if (!f || f.dataset.bound) return; f.dataset.bound = "1";
    var st = f.querySelector("[data-bf-status]");
    function err(el, msg) { if (st) { st.hidden = false; st.className = "form-status is-error"; st.textContent = msg; } if (el) { el.setCustomValidity(msg); el.reportValidity(); el.focus(); } }
    f.addEventListener("input", function (e) { if (e.target && e.target.setCustomValidity) e.target.setCustomValidity(""); if (st) st.hidden = true; });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); if (f.dataset.sending === "1") return;
      var E = f.elements, co = E.company.value.trim(), cn = E.contact_name.value.trim(), em = E.email.value.trim(), ph = E.phone.value.trim();
      if (!co) return err(E.company, "Please enter your company name.");
      if (!cn) return err(E.contact_name, "Please enter a contact name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) return err(E.email, "Please enter a valid email address.");
      if (ph && ph.replace(/\D/g, "").length < 7) return err(E.phone, "Please enter a full phone number, or leave it blank.");
      var services = []; f.querySelectorAll('input[name="services"]:checked').forEach(function (c) { services.push(c.value); });
      var p = new URLSearchParams();
      p.append("form-name", "builders"); p.append("company_website", E.company_website.value);
      p.append("company", co); p.append("contact_name", cn); p.append("email", em); p.append("phone", ph);
      p.append("areas_served", E.areas_served.value.trim()); p.append("services", services.join(", "));
      p.append("notes", E.notes.value.trim()); p.append("source_page", location.pathname);
      var btn = f.querySelector("[data-bf-submit]"), txt = btn ? btn.textContent : "";
      f.dataset.sending = "1"; if (btn) { btn.disabled = true; btn.textContent = "Sending\u2026"; }
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: p.toString() })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          ["[data-bf-fields]", "[data-bf-actions]", "[data-bf-intro]", "[data-bf-title]"].forEach(function (s) { var x = f.querySelector(s); if (x) x.hidden = true; });
          if (st) st.hidden = true;
          var ok = f.querySelector("[data-bf-success]"); if (ok) { ok.hidden = false; try { ok.scrollIntoView({ block: "center" }); } catch (x) {} }
          if (!E.company_website.value && typeof window.gtag === "function") window.gtag("event", "builder_signup", { form_name: "builders", form_source: "builders_page" });
        })
        .catch(function () {
          f.dataset.sending = ""; if (btn) { btn.disabled = false; btn.textContent = txt; }
          err(null, "Sorry, that didn\u2019t send. Please try again in a moment.");
        });
    });
  }
  function init() { document.querySelectorAll("form[data-builders-form]").forEach(bind); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

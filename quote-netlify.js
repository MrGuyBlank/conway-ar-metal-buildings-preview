/* Netlify Forms handler for the quote form.
   Runs independently of React hydration. If the inline form script is attached, this does nothing.
   If hydration replaced the form and dropped the inline script, this binds the same behavior. */
(function () {
  var THANKS = "Thanks — we got your request. A local builder will reach out shortly; for anything urgent call (619) 844-4401.";
  var labels = ["Step 1 of 3 · Building", "Step 2 of 3 · Timing", "Step 3 of 3 · Contact"];

  function bind(form) {
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "1";
    document.documentElement.classList.add("js");
    var step = 1;
    function show(n) {
      step = n;
      form.querySelectorAll("[data-step]").forEach(function (el) {
        el.classList.toggle("is-active", el.getAttribute("data-step") === String(n));
      });
      form.querySelectorAll("[data-progress]").forEach(function (el) {
        el.classList.toggle("on", Number(el.getAttribute("data-progress")) <= n);
      });
      var label = form.querySelector("[data-step-label]");
      if (label) label.textContent = labels[n - 1];
      var back = form.querySelector("[data-back]");
      var next = form.querySelector("[data-next]");
      var submit = form.querySelector("[data-submit]");
      if (back) back.hidden = n === 1;
      if (next) next.hidden = n === 3;
      if (submit) submit.hidden = n !== 3;
    }
    function validStep(n) {
      var box = form.querySelector('[data-step="' + n + '"]');
      if (!box) return true;
      var fields = box.querySelectorAll("input, select, textarea");
      for (var i = 0; i < fields.length; i++) {
        if (!fields[i].checkValidity()) { fields[i].reportValidity(); return false; }
      }
      return true;
    }
    var nextBtn = form.querySelector("[data-next]");
    var backBtn = form.querySelector("[data-back]");
    if (nextBtn) nextBtn.addEventListener("click", function () { if (validStep(step)) show(step + 1); });
    if (backBtn) backBtn.addEventListener("click", function () { show(Math.max(1, step - 1)); });
    show(1);

    function showError(msg) {
      var status = form.querySelector("[data-form-status]");
      if (status) { status.hidden = false; status.className = "form-status is-error"; status.textContent = msg; }
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (document.documentElement.classList.contains("js") && step !== 3) { if (validStep(step)) show(step + 1); return; }
      if (!form.reportValidity()) return;
      var consent = form.querySelector('[name="consent"]');
      if (consent && !consent.checked) { consent.reportValidity(); return; }
      if (form.dataset.sending === "1") return;
      var params = new URLSearchParams();
      if (!form.querySelector('input[name="form-name"]')) params.append("form-name", "quote");
      var fields = form.querySelectorAll("input[name], select[name], textarea[name]");
      for (var i = 0; i < fields.length; i++) {
        var el = fields[i];
        if (el.type === "checkbox" || el.type === "radio") { if (el.checked) params.append(el.name, el.value || "yes"); }
        else params.append(el.name, el.value);
      }
      params.append("source_page", form.getAttribute("data-source") || window.location.pathname);
      var btn = form.querySelector("[data-submit]");
      var btnText = btn ? btn.textContent : "";
      form.dataset.sending = "1";
      if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
      var st = form.querySelector("[data-form-status]");
      if (st) { st.hidden = true; st.textContent = ""; }
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString()
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        var kids = form.children;
        for (var k = 0; k < kids.length; k++) {
          var c = kids[k];
          if (c.tagName !== "H2" && !c.hasAttribute("data-form-success")) c.hidden = true;
        }
        var title = form.querySelector("[data-form-title]");
        if (title) title.hidden = true;
        var success = form.querySelector("[data-form-success]");
        if (success) {
          var p = success.querySelector("p");
          if (p) p.textContent = THANKS;
          success.hidden = false;
          try { success.scrollIntoView({ block: "center" }); } catch (e) {}
        } else {
          showError(THANKS);
        }
      }).catch(function (err) {
        form.dataset.sending = "";
        if (btn) { btn.disabled = false; btn.textContent = btnText; }
        showError("Sorry, your request could not be sent" + (err && err.message ? " (" + err.message + ")" : "") + ". Please call (619) 844-4401 and we will take your details by phone.");
      });
    });
  }

  function scan() {
    document.documentElement.classList.add("js");
    var forms = document.querySelectorAll("form[data-quote-form]");
    for (var i = 0; i < forms.length; i++) bind(forms[i]);
  }

  function start() {
    // Give React hydration a moment; inline scripts mark bound forms synchronously while parsing.
    setTimeout(scan, 0);
    setTimeout(scan, 1500);
    if (window.MutationObserver) {
      new MutationObserver(function () { scan(); }).observe(document.documentElement, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

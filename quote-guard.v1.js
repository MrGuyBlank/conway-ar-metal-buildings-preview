/* Quote form guard: runs before the form's own submit handler (capture phase).
   Requires a name and at least one way to reach the person (phone or email). */
(function () {
  function msg(el, text) { el.setCustomValidity(text); el.reportValidity(); }
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t && t.form && t.form.matches && t.form.matches("form[data-quote-form]") && t.setCustomValidity) {
      t.setCustomValidity("");
      if (t.name === "phone" || t.name === "email") {
        var o = t.form.elements[t.name === "phone" ? "email" : "phone"];
        if (o && o.setCustomValidity) o.setCustomValidity("");
      }
    }
  }, true);
  document.addEventListener("submit", function (e) {
    var f = e.target;
    if (!f || !f.matches || !f.matches("form[data-quote-form]")) return;
    var s3 = f.querySelector('[data-step="3"]');
    if (document.documentElement.classList.contains("js") && s3 && !s3.classList.contains("is-active")) return;
    var n = f.elements["name"], p = f.elements["phone"], m = f.elements["email"];
    var block = function () { e.preventDefault(); e.stopImmediatePropagation(); };
    [n, p, m].forEach(function (x) { if (x && x.setCustomValidity) x.setCustomValidity(""); });
    if (n && !n.value.trim()) { block(); msg(n, "Please enter your name."); return; }
    var pv = p ? p.value.trim() : "", mv = m ? m.value.trim() : "";
    if (!pv && !mv) { block(); msg(p || m, "Please enter a phone number or an email so a builder can reach you."); return; }
    if (pv && pv.replace(/\D/g, "").length < 7) { block(); msg(p, "Please enter a full phone number, or leave it blank and use email."); return; }
    if (mv && m && !m.checkValidity()) { block(); m.reportValidity(); return; }
  }, true);
})();

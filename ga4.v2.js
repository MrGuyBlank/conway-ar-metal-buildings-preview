/* Google Analytics 4 (G-WZX47WYMK6) config + generate_lead events.
   Fires generate_lead after a successful (HTTP 2xx) Netlify form POST for the
   "quote" form (contact form, inline quote forms, calculator estimate box) and the "checklist" form.
   Honeypot-flagged (bot) posts are ignored.
   v2: form_source "chat_widget" when the post carries lead_source=chat_widget (website chat assistant). */
(function () {
  var ID = "G-WZX47WYMK6";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", ID);
  var LEAD_FORMS = { quote: 1, checklist: 1 };
  var of = window.fetch;
  if (!of || of.__gaWrapped) return;
  function fields(body) {
    try {
      if (typeof body === "string") return new URLSearchParams(body);
      if (body instanceof URLSearchParams) return body;
      if (typeof FormData !== "undefined" && body instanceof FormData) return body;
    } catch (e) {}
    return null;
  }
  var wrapped = function (input, init) {
    var p = of.apply(this, arguments);
    try {
      var url = typeof input === "string" ? input : (input && input.url) || "";
      var method = ((init && init.method) || (input && input.method) || "GET").toUpperCase();
      var u = new URL(url, location.href);
      var f = method === "POST" && u.origin === location.origin && u.pathname === "/" ? fields(init && init.body) : null;
      var name = f && f.get("form-name");
      if (name && LEAD_FORMS[name] && !(f.get("company_website") || "")) {
        var src = f.get("source_page") || location.pathname;
        var source = f.get("lead_source") === "chat_widget" ? "chat_widget" : name === "checklist" ? "permit_checklist" : (/calculator/.test(f.get("notes") || "") || src.indexOf("/cost-calculator") === 0 ? "cost_calculator" : "quote_form");
        p.then(function (res) {
          if (res && res.ok) window.gtag("event", "generate_lead", { form_name: name, form_source: source, page_path: location.pathname });
        }, function () {});
      }
    } catch (e) {}
    return p;
  };
  wrapped.__gaWrapped = true;
  window.fetch = wrapped;
})();

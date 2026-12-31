/* v2: also clears the Netlify badge (#nl-badge-frame) when it loads late.
   GA4: the generate_lead event (form_source chat_widget) is fired by /ga4.v2.js after a 2xx response, keyed on lead_source.
   Conway AR Metal Buildings chat assistant: scripted, runs entirely in the browser.
   No third-party services. Answers come only from facts published on this site.
   The only network request it makes is the optional quote submission to the site's own Netlify "quote" form. */
(function () {
  if (window.__cmbChat) return; window.__cmbChat = 1;
  var KEY = "cmbChatOpen";
  var KB = [
    { id: "costs", w: 1.3, label: "Costs & prices", kw: ["cost", "price", "pricing", "how much", "expensive", "cheap", "budget", "estimate", "afford", "per square", "sq ft", "quote price", "40x60", "30x40", "50x100"],
      a: 'Typical 2026 planning ranges from our cost guide: an installed carport about $1,800–$8,500, a two-car metal garage about $18,000–$38,000, a weather-tight 30×40 shop about $36,000–$70,000, and a turnkey 40×60 building about $72,000–$108,000. These are estimates, not quotes; local bids change with steel prices, site work, doors and engineering. Try the <a href="/cost-calculator/">cost calculator</a> for your size, or read the <a href="/cost-guide/">cost guide</a>.' },
    { id: "barndo", w: 1, label: "Barndominiums", kw: ["barndo", "shouse", "shop house", "living quarters", "metal home", "metal house"],
      a: 'Our cost guide puts a barndominium shell at about $22–$50 per sq ft and a finished barndominium at about $95–$130+ per sq ft, because the living-space finish drives the total. A finished barndo isn’t automatically cheaper than a stick-built house. See <a href="/barndominiums/">barndominiums</a> and the <a href="/blog/barndominium-cost-arkansas-faulkner-county/">Arkansas barndominium cost article</a>.' },
    { id: "shops", w: 1, label: "Garages & shops", kw: ["garage", "shop", "workshop", "man cave", "lift", "two-car", "2 car", "two car", "storage building"],
      a: 'A two-car metal garage typically runs about $18,000–$38,000, a weather-tight 30×40 shop about $36,000–$70,000, a turnkey 40×60 building about $72,000–$108,000, and an insulated working shop about $42–$75 per sq ft. These are planning estimates, not quotes. More on <a href="/metal-shops-garages/">metal shops &amp; garages</a>.' },
    { id: "carports", w: 1, label: "Carports & RV", kw: ["carport", "rv", "boat", "camper", "trailer", "lean-to", "lean to", "cover"],
      a: 'An installed carport (roof and legs, no walls or slab) typically runs about $1,800–$8,500, and an enclosed RV building with a taller eave costs more than a standard garage. Inside Conway city limits, accessory structures over 50 sq ft need a building permit. See <a href="/rv-boat-storage/">RV, boat storage &amp; carports</a>.' },
    { id: "commercial", w: 1, label: "Commercial", kw: ["commercial", "warehouse", "business", "office", "industrial", "retail", "church", "fleet", "manufactur", "license", "contractor license"],
      a: 'Commercial steel buildings are priced by engineered bid, so there’s no honest flat price. Arkansas requires a commercial contractor license for non-single-family projects of $50,000 or more. See <a href="/commercial-steel-buildings/">commercial steel buildings</a>.' },
    { id: "permits", w: 1.6, label: "Permits", kw: ["permit", "code", "zoning", "setback", "inspection", "faulkner county", "county", "city of conway", "flood", "hoa", "allowed", "legal", "wind"],
      a: 'Inside Conway city limits, accessory buildings over 50 sq ft need a permit, metal buildings need engineering for 90 mph winds (including footing and anchorage), and buildings 160 sq ft and larger need a continuous perimeter foundation. Unincorporated Faulkner County has no county building permit, but floodplain permits apply in mapped flood hazard areas. Details are in the <a href="/permit-guide/">permit guide</a>, and the <a href="/permit-quiz/">permit quiz</a> helps you check your lot.' },
    { id: "financing", w: 1.6, label: "Financing", kw: ["financ", "loan", "mortgage", "lender", "bank", "usda", "fha", "va loan", "credit", "appraisal", "down payment", "farm credit"],
      a: 'Most barndominium builds around Faulkner County use a construction-to-permanent loan, and USDA, VA, FHA and Farm Credit options can apply when the home qualifies. The appraisal is the main hurdle, so a barndo designed and finished like a typical home is easier to finance. Read <a href="/blog/barndominium-financing-arkansas/">how to finance a barndominium in Arkansas</a>.' },
    { id: "saferoom", w: 1.6, label: "Tornado safe rooms", kw: ["tornado", "safe room", "saferoom", "storm", "shelter", "hurricane", "rebate", "fema"],
      a: 'An engineered, well-anchored metal building handles high winds well, but no ordinary building is designed to survive a direct hit from a strong tornado; a FEMA P-361 / ICC 500 safe room is the life-safety option. FEMA estimates about $12,700–$16,100 for an 8×8 ft safe room built into a new home, and Arkansas’s individual shelter rebate ended in 2016. See <a href="/blog/barndominium-tornado-safe-room-arkansas/">tornado safety and safe rooms</a>.' },
    { id: "tax", w: 1.6, label: "Property tax", kw: ["tax", "taxes", "assess", "millage", "homestead", "assessor"],
      a: 'Arkansas taxes 20% of a building’s appraised value at your local millage; for 2025 that’s 50.60 mills inside Conway city limits and 46.40 mills in the rural Conway district. A home you live in can get a homestead credit of up to $600 a year. See <a href="/blog/metal-building-property-tax-faulkner-county/">property taxes on new buildings</a>.' },
    { id: "timeline", w: 1.6, label: "Timeline", kw: ["how long", "timeline", "lead time", "weeks", "months", "when can", "schedule", "fast", "quick", "soon", "time to build", "delivery"],
      a: 'This site doesn’t publish build times, because they depend on permits, steel lead times and each builder’s schedule. Inside Conway, plan for permit review and a footing inspection before concrete is poured; the free checklist on the <a href="/permit-guide/">permit guide</a> lists each step. A local builder can give you a realistic schedule with your quote.' },
    { id: "sizes", w: 1.6, label: "Sizes", kw: ["size", "big", "dimension", "fit", "24x30", "how large", "how wide", "eave", "height", "tall", "square feet"],
      a: 'Homeowners often ask about 24×30 garages, 30×40 shops and 40×60 shops or barns; the right size depends on your vehicles, door height and whether you need a slab, insulation or living space. An RV usually needs a taller eave, which adds cost. The <a href="/size-visualizer/">size visualizer</a> shows what fits.' },
    { id: "slab", w: 1.6, label: "Foundations & slabs", kw: ["slab", "concrete", "foundation", "footing", "anchor", "pad", "gravel", "floor"],
      a: 'Inside Conway, buildings 160 sq ft and larger need a permanent foundation that runs continuously around the perimeter, and metal buildings need engineered footing and anchorage details. A standard 4-inch concrete slab is estimated at about $5–$9 per sq ft, and kit-only prices usually leave the slab out. See the <a href="/blog/metal-building-cost-conway-ar/">Conway cost article</a> and the <a href="/permit-guide/">permit guide</a>.' },
    { id: "brands", w: 1.6, label: "Brands", kw: ["brand", "steelmaster", "mueller", "armstrong", "morton", "butler", "nucor", "olympia", "worldwide", "cleary", "lester", "varco", "kit", "manufacturer"],
      a: 'Our <a href="/steel-building-brands/">brand guide</a> summarizes what brands like SteelMaster, Mueller, Armstrong Steel, Morton Buildings, Butler and Nucor say about their building systems and Arkansas coverage. It isn’t a ranking, and this site isn’t affiliated with any brand.' },
    { id: "compare", w: 1.6, label: "Metal vs. pole barn", kw: ["pole barn", "post frame", "post-frame", "stick built", "stick-built", "wood", "versus", " vs", "compare", "better", "difference"],
      a: 'For a basic shell on acreage, a pole barn is often the lowest-cost option, while a steel building makes more sense for wide clear spans, tall eaves and long-term durability. For a home, a finished barndominium isn’t automatically cheaper than stick-built. Read <a href="/blog/metal-building-vs-pole-barn-vs-stick-built/">metal vs. pole barn vs. stick-built</a>.' },
    { id: "areas", w: 1, label: "Areas served", kw: ["area", "serve", "town", "where", "greenbrier", "vilonia", "mayflower", "cabot", "maumelle", "morrilton", "russellville", "little rock", "nlr", "conway", "near me", "location", "zip"],
      a: 'We cover Conway and Faulkner County, including Greenbrier, Vilonia and Mayflower, plus nearby Cabot, Maumelle, Morrilton, Russellville and North Little Rock. Permit rules change at city and county lines, so tell the builder exactly where the property is. See the <a href="/faq/">FAQ</a> or an area page like <a href="/areas/greenbrier/">Greenbrier</a>.' },
    { id: "how", w: 1.2, label: "How it works", kw: ["how does", "how it works", "who are you", "what is this", "free", "obligation", "builder", "contractor", "are you", "human", "person", "real", "call", "phone", "talk", "contact", "company"],
      a: 'Conway AR Metal Buildings is a free quote-matching service, not a builder, and I’m an automated assistant, not a person. You describe your project once, and an independent local builder who serves your area follows up with a quote; there’s no cost or obligation. Tap “Get a free quote” below or use the <a href="/contact/">quote form</a>.' }
  ];
  var QUICK = ["costs", "barndo", "permits", "financing", "saferoom", "how"];
  var TYPES = [["Garage or shop", "Metal shop or garage"], ["Barndominium", "Barndominium"], ["Carport or RV/boat storage", "RV / boat storage or carport"], ["Pole barn or ag building", "Pole barn or ag building"], ["Commercial building", "Commercial steel building"], ["Not sure yet", "Not sure yet"]];
  var TIMES = ["As soon as possible", "1–3 months", "3–6 months", "6–12 months", "Just researching"];
  var asked = [], freeQs = [], lead = null, sending = false;
  var root, panel, log, input, form, bubble, quickBox, lastFocus;

  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  function say(html, who) {
    var m = el("div", { "class": "cmb-msg cmb-" + (who || "bot") });
    if (who === "user") m.textContent = html; else m.innerHTML = html;
    log.appendChild(m); log.scrollTop = log.scrollHeight;
    if (who !== "user" && m.offsetHeight > log.clientHeight * 0.6) log.scrollTop += m.getBoundingClientRect().top - log.getBoundingClientRect().top - 8;
    return m;
  }
  function quick(items) {
    quickBox.innerHTML = "";
    items.forEach(function (it) {
      var b = el("button", { type: "button", "class": "cmb-chip" }); b.textContent = it[0];
      b.addEventListener("click", function () { it[1](); });
      quickBox.appendChild(b);
    });
  }
  function menu() {
    var items = QUICK.map(function (id) { var t = find(id); return [t.label, function () { userSays(t.label); answer(t); }]; });
    items.push(["Get a free quote", startLead]);
    quick(items);
  }
  function find(id) { for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i]; }
  function answer(t) {
    if (asked.indexOf(t.label) < 0) asked.push(t.label);
    setTimeout(function () { say(t.a); menu(); }, 250);
  }
  function userSays(t) { say(t, "user"); }
  function match(text) {
    var s = " " + text.toLowerCase().replace(/[×]/g, "x").replace(/\s+/g, " ") + " ", best = null, bs = 0;
    KB.forEach(function (t) {
      var sc = 0; t.kw.forEach(function (k) { var i = s.indexOf(k); while (i >= 0) { if (k.charAt(0) === " " || !/[a-z0-9]/.test(s.charAt(i - 1))) { sc += k.length > 5 ? 2 : 1; break; } i = s.indexOf(k, i + 1); } });
      sc *= t.w || 1;
      if (sc > bs) { bs = sc; best = t; }
    });
    if (best && best.id === "costs") { var sp = ["barndo", "shops", "carports", "commercial"].filter(function (id) { var t = find(id); return t.kw.some(function (k) { return s.indexOf(k) >= 0 && !/[a-z0-9]/.test(s.charAt(s.indexOf(k) - 1)); }); }); if (sp.length) best = find(sp[0]); }
    return best;
  }
  function fallback() {
    setTimeout(function () {
      say('Sorry, I don’t have a scripted answer for that. I can only answer from this site’s guides, and I don’t want to guess. A local builder can answer it directly: tap “Get a free quote,” or browse the <a href="/faq/">FAQ</a>.');
      menu();
    }, 250);
  }

  // ---- lead flow ----
  function startLead() {
    if (lead && lead.done) { say("Your request is already sent. A local builder will follow up."); return; }
    userSays("Get a free quote");
    lead = { step: "name" };
    setTimeout(function () { say("Great. I’ll collect a few details and pass them to an independent local builder who serves your area. What’s your name?"); quick([["Cancel", cancelLead]]); setInputMode("text", "Your name"); }, 250);
  }
  function cancelLead() { lead = null; userSays("Cancel"); say("No problem. Ask me anything else."); setInputMode("text", "Type a question"); menu(); }
  function setInputMode(type, ph) { input.type = type; input.placeholder = ph; input.setAttribute("aria-label", ph); input.focus(); }
  function leadInput(v) {
    if (lead.step === "name") {
      if (!v) return say("Please enter your name.");
      if (/\?/.test(v) || v.split(/\s+/).length > 5) return say("I’m collecting your name for the quote right now. Please enter your name, or tap Cancel to go back to questions.");
      lead.name = v.slice(0, 80); lead.step = "contact";
      say("Thanks, " + esc(lead.name) + ". What’s the best phone number or email for the builder to reach you? You can give both.");
      quick([["Cancel", cancelLead]]); setInputMode("text", "Phone or email");
    } else if (lead.step === "contact") {
      var em = (v.match(/[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}/) || [""])[0];
      var rest = v.replace(em, ""); var digits = rest.replace(/\D/g, "");
      var ph = digits.length >= 7 ? rest.replace(/[^\d()+\-. ]/g, "").trim() : "";
      if (!em && !ph) return say("Please enter a full phone number or a valid email address so a builder can reach you.");
      if (v.indexOf("@") >= 0 && !em) return say("That email doesn’t look complete. Please check it, or enter a phone number instead.");
      lead.email = em; lead.phone = ph.slice(0, 30); lead.step = "type";
      say("What do you want to build?");
      quick(TYPES.map(function (t) { return [t[0], function () { userSays(t[0]); lead.type = t[1]; askTown(); }]; }).concat([["Cancel", cancelLead]]));
      setInputMode("text", "Or type it here");
    } else if (lead.step === "type") {
      lead.type = "Not sure yet"; lead.typeText = v.slice(0, 120); askTown();
    } else if (lead.step === "town") {
      if (!v) return say("Please enter the town or ZIP where you’d build.");
      lead.town = v.slice(0, 60); lead.step = "time";
      say("When are you hoping to build?");
      quick(TIMES.map(function (t) { return [t, function () { userSays(t); lead.time = t; confirmLead(); }]; }).concat([["Cancel", cancelLead]]));
      setInputMode("text", "Or type a timeline");
    } else if (lead.step === "time") {
      lead.time = v.slice(0, 40); confirmLead();
    } else if (lead.step === "confirm") {
      if (/^y(es)?\b|send|ok|sure/i.test(v)) submitLead(); else cancelLead();
    }
  }
  function askTown() { lead.step = "town"; say("Which town or ZIP is the property in?"); quick([["Cancel", cancelLead]]); setInputMode("text", "Town or ZIP"); }
  function confirmLead() {
    lead.step = "confirm";
    say("Here’s what I’ll send:<br>• Name: " + esc(lead.name) + (lead.phone ? "<br>• Phone: " + esc(lead.phone) : "") + (lead.email ? "<br>• Email: " + esc(lead.email) : "") +
      "<br>• Project: " + esc(lead.typeText || lead.type) + "<br>• Location: " + esc(lead.town) + "<br>• Timeline: " + esc(lead.time) +
      "<br>Is it OK for independent local builders to contact you by phone, text or email about this metal building request? Consent isn’t required to buy anything. See our <a href=\"/privacy/\">privacy policy</a>.");
    quick([["Yes, send my request", function () { userSays("Yes, send my request"); submitLead(); }], ["Cancel", cancelLead]]);
    setInputMode("text", "Type yes to send");
  }
  function submitLead() {
    if (sending) return; sending = true; quick([]);
    var hp = root.querySelector('input[name="company_website"]');
    var notes = "Sent from the website chat assistant." + (lead.typeText ? " Project: " + lead.typeText + "." : "") +
      (asked.length ? " Topics asked: " + asked.join(", ") + "." : "") + (freeQs.length ? " Questions typed: " + freeQs.slice(-4).map(function (q) { return "\u201c" + q + "\u201d"; }).join("; ") + "." : "");
    var p = new URLSearchParams();
    var data = { "form-name": "quote", company_website: hp ? hp.value : "", building_type: lead.type, size_approx: "Not given (chat)", location: lead.town, timeline: lead.time,
      budget_range: "Not sure yet", notes: notes.slice(0, 900), name: lead.name, phone: lead.phone || "", email: lead.email || "", consent: "yes",
      source_page: location.pathname + " (website chat)", lead_source: "chat_widget" };
    for (var k in data) p.append(k, data[k]);
    var wait = say("Sending…");
    fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: p.toString() })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        wait.remove(); lead.done = true; sending = false;
        say("Thanks, " + esc(lead.name) + ". Your request was sent. An independent local builder who serves " + esc(lead.town) + " will follow up" + (lead.phone && lead.email ? " by phone or email." : lead.phone ? " by phone or text." : " by email.") + " Any price you see on this site is a planning estimate; the builder gives the actual quote.");
        setInputMode("text", "Type a question"); menu();
      })
      .catch(function () {
        wait.remove(); sending = false;
        say('Sorry, that didn’t send. Please try again, or use the <a href="/contact/">quote form</a>.');
        quick([["Try again", submitLead], ["Cancel", cancelLead]]);
      });
  }

  // ---- UI ----
  function onSubmit(e) {
    e.preventDefault(); var v = input.value.trim(); input.value = "";
    if (!v) return;
    if (lead && !lead.done && lead.step) { userSays(v); return leadInput(v); }
    userSays(v); freeQs.push(v.slice(0, 120));
    if (/\b(quote|bid|get started|sign up|contact a builder)\b/i.test(v) && !/how much|cost|price/i.test(v)) return startLead();
    var t = match(v); if (t) answer(t); else fallback();
  }
  function focusables() { return [].slice.call(panel.querySelectorAll('a[href],button:not([disabled]),input:not([type=hidden]):not([tabindex="-1"])')).filter(function (x) { return x.offsetParent !== null; }); }
  function trap(e) {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    var f = focusables(); if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function open(restore) {
    if (!log.childNodes.length) {
      say("Hi! I’m an automated assistant for Conway AR Metal Buildings, not a person. I can answer common questions from this site’s cost, permit and planning guides. If you request a quote, an independent local builder follows up.");
      menu();
    }
    root.classList.add("cmb-open"); panel.hidden = false; bubble.setAttribute("aria-expanded", "true"); ss(KEY, "1");
    lastFocus = restore ? null : document.activeElement;
    if (!restore || window.innerWidth > 640) setTimeout(function () { input.focus(); }, 30);
  }
  function close() {
    root.classList.remove("cmb-open"); panel.hidden = true; bubble.setAttribute("aria-expanded", "false"); ss(KEY, "0");
    bubble.focus();
  }
  function bottomOffset() {
    var off = 0, vh = window.innerHeight;
    document.querySelectorAll(".sticky-bar, #nl-badge-frame, iframe[id*=nl-badge], iframe[class*=nl-badge], [class*=nl-badge]").forEach(function (x) {
      var cs = getComputedStyle(x); if (cs.display === "none" || cs.visibility === "hidden" || !x.offsetHeight) return;
      var r = x.getBoundingClientRect(); if (r.top < vh && r.bottom > vh - 160 && r.right > window.innerWidth - 260) off = Math.max(off, vh - r.top);
      else if (r.top < vh && r.bottom > vh - 160 && x.classList.contains("sticky-bar")) off = Math.max(off, vh - r.top);
    });
    root.style.setProperty("--cmb-bottom", (Math.round(off) + 12) + "px");
  }
  function dodge() {
    if (root.classList.contains("cmb-open") || window.innerWidth > 900) { root.classList.remove("cmb-dodge"); return; }
    var br = bubble.getBoundingClientRect(), hit = false;
    var a = document.activeElement;
    if (a && !root.contains(a) && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) hit = true;
    if (!hit) document.querySelectorAll("main button, main input, main select, main textarea, main a.btn, main label.check").forEach(function (x) {
      if (hit || !x.offsetParent) return; var r = x.getBoundingClientRect();
      if (r.right > br.left - 6 && r.left < br.right + 6 && r.bottom > br.top - 6 && r.top < br.bottom + 6) hit = true;
    });
    root.classList.toggle("cmb-dodge", hit);
  }
  function build() {
    root = el("div", { "class": "cmb-root no-print", id: "cmb-chat" });
    bubble = el("button", { type: "button", "class": "cmb-bubble", "aria-expanded": "false", "aria-controls": "cmb-panel", "aria-label": "Questions? Chat with our automated assistant" },
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><span class="cmb-bubble-text">Questions? Chat with us</span>');
    panel = el("div", { "class": "cmb-panel", id: "cmb-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "cmb-title" });
    panel.hidden = true;
    panel.innerHTML = '<div class="cmb-head"><div><strong id="cmb-title">Conway AR Metal Buildings</strong><span>Automated assistant · answers from our guides</span></div>' +
      '<button type="button" class="cmb-close" aria-label="Close chat">×</button></div>' +
      '<div class="cmb-log" role="log" aria-live="polite" aria-relevant="additions" tabindex="0" aria-label="Chat messages"></div>' +
      '<div class="cmb-quick" role="group" aria-label="Suggested questions"></div>' +
      '<form class="cmb-form" autocomplete="on"><label class="cmb-sr" for="cmb-input">Type a question</label>' +
      '<input id="cmb-input" type="text" maxlength="300" placeholder="Type a question" aria-label="Type a question" autocomplete="off">' +
      '<input type="text" name="company_website" class="cmb-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button type="submit" class="cmb-send" aria-label="Send">Send</button></form>' +
      '<p class="cmb-fine">Scripted answers that run in your browser. Only what you send in the quote step leaves this page.</p>';
    root.appendChild(panel); root.appendChild(bubble); document.body.appendChild(root);
    log = panel.querySelector(".cmb-log"); quickBox = panel.querySelector(".cmb-quick"); form = panel.querySelector(".cmb-form"); input = panel.querySelector("#cmb-input");
    bubble.addEventListener("click", function () { if (root.classList.contains("cmb-open")) close(); else open(); });
    panel.querySelector(".cmb-close").addEventListener("click", close);
    panel.addEventListener("keydown", trap);
    form.addEventListener("submit", onSubmit);
    var t; function later() { clearTimeout(t); t = setTimeout(function () { bottomOffset(); dodge(); }, 80); }
    window.addEventListener("scroll", later, { passive: true }); window.addEventListener("resize", later);
    document.addEventListener("focusin", later); document.addEventListener("focusout", later);
    bottomOffset(); dodge();
    var ticks = 0, iv = setInterval(function () { bottomOffset(); if (++ticks > 15) clearInterval(iv); }, 2000);
    if (window.MutationObserver) new MutationObserver(later).observe(document.body, { childList: true });
    root.classList.add("cmb-ready");
    if (ss(KEY) === "1") open(true);
  }
  function boot() {
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/assets/chat.v1.css";
    l.onload = build; l.onerror = build; document.head.appendChild(l);
  }
  function start() { (window.requestIdleCallback || function (f) { setTimeout(f, 1200); })(boot, { timeout: 3000 }); }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);
})();

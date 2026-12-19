/* AfricanTrove Coming Soon | v1.0.3 */
(function () {
  "use strict";

  /* ===== SETTINGS: fill these in before going live ===== */
  var CONFIG = {
    // Where form submissions are sent. Leave empty to email them instead (opens the visitor's email app).
    // Works with any service that accepts a JSON POST (e.g. Formspree, a HubSpot/Make webhook).
    formEndpoint: "https://script.google.com/macros/s/AKfycbzMfh51PafWvgv7XHCSBm7AmMeD6e6oqHP2oT28v3FjPYXHa4Jx3NeBiXb7jV1WOp8/exec",
    // Fallback email address used when formEndpoint is empty.
    fallbackEmail: "dave@africantrove.com",
    // WhatsApp number in international format, digits only (e.g. "2348012345678"). Empty hides the widget.
    whatsappNumber: "",
    social: { instagram: "", linkedin: "", facebook: "" }
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ===== WhatsApp + social links ===== */
  var wa = $("[data-whatsapp]");
  if (wa) {
    if (CONFIG.whatsappNumber) wa.href = "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent("Hello AfricanTrove, I have a question.");
    else wa.hidden = true;
  }
  $$("[data-social]").forEach(function (a) {
    var url = CONFIG.social[a.getAttribute("data-social")];
    if (url) a.href = url; else { a.removeAttribute("target"); a.addEventListener("click", function (e) { e.preventDefault(); }); a.setAttribute("aria-disabled", "true"); a.title = "Coming soon"; }
  });

  /* ===== Hero slider ===== */
  var slides = $$(".slide"), dots = $$(".dots button"), current = 0, timer = null;
  var hero = $(".hero");
  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) {
      var on = n === current;
      s.classList.toggle("is-active", on);
      s.setAttribute("aria-hidden", on ? "false" : "true");
      $$("button", s).forEach(function (b) { b.tabIndex = on ? 0 : -1; });
    });
    dots.forEach(function (d, n) { d.setAttribute("aria-selected", n === current ? "true" : "false"); });
  }
  function play() { stop(); if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(function () { show(current + 1); }, 6000); }
  function stop() { if (timer) clearInterval(timer); timer = null; }
  dots.forEach(function (d, n) { d.addEventListener("click", function () { show(n); play(); }); });
  if (hero) {
    hero.addEventListener("mouseenter", stop); hero.addEventListener("mouseleave", play);
    hero.addEventListener("focusin", stop); hero.addEventListener("focusout", play);
    var x0 = null;
    hero.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { show(current + (dx < 0 ? 1 : -1)); play(); }
    });
  }
  show(0); play();

  /* ===== Join the Movement menus ===== */
  function closeMenus(except) {
    $$("[data-join]").forEach(function (m) { if (m !== except) { m.classList.remove("open"); $(".join-toggle", m).setAttribute("aria-expanded", "false"); } });
  }
  $$("[data-join]").forEach(function (m) {
    var t = $(".join-toggle", m);
    t.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !m.classList.contains("open");
      closeMenus(m); m.classList.toggle("open", open); t.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  document.addEventListener("click", function () { closeMenus(null); });

  /* ===== Mobile navigation ===== */
  var header = $(".site-header"), navT = $(".nav-toggle"), nav = $("#main-nav");
  if (nav) {
    var mj = document.createElement("button");
    mj.type = "button"; mj.className = "btn btn-green mobile-join"; mj.textContent = "Join the Movement"; mj.setAttribute("data-open", "vendor-menu");
    nav.appendChild(mj);
  }
  if (navT) navT.addEventListener("click", function () {
    var open = !header.classList.contains("nav-open");
    header.classList.toggle("nav-open", open); navT.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("#main-nav a").forEach(function (a) { a.addEventListener("click", function () { header.classList.remove("nav-open"); navT.setAttribute("aria-expanded", "false"); }); });

  /* ===== Modals ===== */
  var lastFocus = null, openModalEl = null;
  function openModal(id, variant) {
    if (id === "vendor-menu") { // mobile: scroll to the three paths
      header.classList.remove("nav-open"); navT.setAttribute("aria-expanded", "false");
      document.getElementById("community").scrollIntoView(); return;
    }
    var m = document.getElementById("modal-" + id); if (!m) return;
    var vf = $(".af-form", m); if (vf) vf.setAttribute("data-variant", variant || "");
    closeMenus(null);
    if (openModalEl) openModalEl.hidden = true; else lastFocus = document.activeElement;
    m.hidden = false; openModalEl = m; document.body.classList.add("modal-open");
    m.scrollTop = 0;
    var f = $("input,select,textarea,button:not(.modal-close)", m) || $(".modal-close", m);
    setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } }, 30);
  }
  function closeModal() {
    if (!openModalEl) return;
    openModalEl.hidden = true; openModalEl = null; document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); } }
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]"); if (o) { e.preventDefault(); openModal(o.getAttribute("data-open"), o.getAttribute("data-variant")); return; }
    if (e.target.closest("[data-close]")) { closeModal(); return; }
    if (e.target.classList && e.target.classList.contains("modal")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (openModalEl) closeModal(); else closeMenus(null); }
    if (e.key === "Tab" && openModalEl) { // keep focus inside the open dialog
      var f = $$("button,input,select,textarea,a[href]", openModalEl).filter(function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ===== Forms ===== */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function setError(field, msg) {
    var wrap = field.closest(".field") || field.closest(".check");
    if (!wrap) return;
    var old = $(".error-msg", wrap); if (old) old.remove();
    wrap.classList.toggle("invalid", !!msg);
    field.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg && wrap.classList.contains("field")) {
      var p = document.createElement("p"); p.className = "error-msg"; p.textContent = msg; p.id = "err-" + Math.random().toString(36).slice(2);
      wrap.appendChild(p); field.setAttribute("aria-describedby", p.id);
    } else field.removeAttribute("aria-describedby");
  }
  function check(field) {
    var v = (field.value || "").trim(), msg = "";
    if (field.type === "checkbox") msg = field.required && !field.checked ? "Please tick this box to subscribe." : "";
    else if (field.required && !v) msg = field.tagName === "SELECT" ? "Please select an option." : "Please fill in this field.";
    else if (field.type === "email" && v && !EMAIL.test(v)) msg = "Please enter a valid email address.";
    setError(field, msg); return !msg;
  }
  $$(".af-form").forEach(function (form) {
    var fields = $$("input,select,textarea", form);
    fields.forEach(function (f) {
      f.addEventListener("blur", function () { if (f.value || f.closest(".invalid")) check(f); });
      f.addEventListener("input", function () { if (f.closest(".invalid")) check(f); });
      f.addEventListener("change", function () { if (f.closest(".invalid")) check(f); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, first = null;
      fields.forEach(function (f) { if (!check(f)) { ok = false; first = first || f; } });
      if (!ok) { first.focus(); return; }
      var variant = form.getAttribute("data-variant");
      var data = { form: form.getAttribute("data-form") + (variant ? " - " + variant : ""), page: location.href, submitted_at: new Date().toISOString() };
      fields.forEach(function (f) { data[f.name] = f.type === "checkbox" ? f.checked : f.value.trim(); });
      var btn = $("button[type=submit]", form), label = btn.textContent;
      btn.disabled = true; btn.textContent = "Sending...";
      send(data).then(function () {
        form.reset(); success(form.getAttribute("data-success"));
      }).catch(function () {
        alert("Sorry, something went wrong sending your details. Please try again in a moment.");
      }).then(function () { btn.disabled = false; btn.textContent = label; });
    });
  });
  function send(data) {
    if (CONFIG.formEndpoint) {
      return fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data), redirect: "follow" })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (j) { if (!j.ok) throw new Error(j.error || "rejected"); });
    }
    var body = Object.keys(data).map(function (k) { return k + ": " + data[k]; }).join("\n");
    window.location.href = "mailto:" + CONFIG.fallbackEmail + "?subject=" + encodeURIComponent("AfricanTrove: " + data.form) + "&body=" + encodeURIComponent(body);
    return Promise.resolve();
  }
  function success(kind) {
    var t = $("#success-title"), p = $("#success-text");
    if (kind === "list") { t.textContent = "You're on the list!"; p.textContent = "Thank you for joining the AfricanTrove community. We'll keep you updated on our journey and let you know when we're ready to launch."; }
    else { t.textContent = "Thanks for joining the movement"; p.textContent = "Your information has been collected. AfricanTrove will contact you as soon as possible."; }
    openModal("success");
  }
})();

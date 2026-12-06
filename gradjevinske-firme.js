/* AeroVisual – JS samo za gradjevinske-firme.html (glavna stranica koristi script.js) */
(function () {
  "use strict";

  var EMAIL = "aerovisual2@gmail.com";

  /* ---------- Godina u futeru ---------- */
  document.querySelectorAll(".js-year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Navigacija (hamburger meni) ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var panel = document.getElementById("navPanel");

  function setMenu(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Zatvori meni" : "Otvori meni");
    panel.classList.toggle("open", open);
  }

  if (toggle && panel) {
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", function (e) {
      if (!panel.contains(e.target) && e.target !== toggle) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function () { setMenu(false); });
  }

  /* ---------- Kontakt forme (mailto, kao i ranije) ---------- */
  document.querySelectorAll(".js-contact-form").forEach(function (form) {
    var hint = form.querySelector(".form-hint");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.elements.name && form.elements.name.value.trim()) || "";
      var contact = (form.elements.contact && form.elements.contact.value.trim()) || "";
      var message = (form.elements.message && form.elements.message.value.trim()) || "";

      if (!message) {
        if (hint) { hint.classList.remove("ok"); hint.textContent = "Upišite lokaciju i poruku (šta Vam treba i rok)."; }
        form.elements.message.focus();
        return;
      }

      var subject = encodeURIComponent(form.getAttribute("data-subject") || "Upit — AeroVisual");
      var body = encodeURIComponent(
        "Ime: " + (name || "-") + "\nEmail ili telefon: " + (contact || "-") +
        "\n\nLokacija i poruka:\n" + message + "\n"
      );

      window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
      if (hint) { hint.classList.add("ok"); hint.textContent = "Otvaramo Vaš e-mail program sa popunjenim upitom."; }
    });
  });

  /* Dugmad koja unapred popunjavaju poruku (npr. „Probno snimanje bez obaveze“) */
  document.querySelectorAll("[data-prefill]").forEach(function (link) {
    link.addEventListener("click", function () {
      var field = document.getElementById("message");
      if (field && !field.value.trim()) field.value = link.getAttribute("data-prefill");
    });
  });

})();

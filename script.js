/* AeroVisual – zajednički JS za sve stranice (bez biblioteka) */
(function () {
  "use strict";

  var EMAIL = "aerovisual2@gmail.com";

  /* ---------- Godina u futeru ---------- */
  document.querySelectorAll(".js-year, #year").forEach(function (el) {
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

  /* ---------- Hero video: učitava se tek posle stranice ---------- */
  var heroVideo = document.getElementById("heroVideo");
  if (heroVideo && heroVideo.dataset.src) {
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var saveData = navigator.connection && navigator.connection.saveData;
    if (!reduceMotion && !saveData) {
      var startVideo = function () {
        heroVideo.src = heroVideo.dataset.src;
        heroVideo.autoplay = true;
        var p = heroVideo.play();
        if (p && p.catch) p.catch(function () {});
      };
      if (document.readyState === "complete") startVideo();
      else window.addEventListener("load", startVideo);
    }
  }

  /* ---------- Video modal ---------- */
  var modal = document.getElementById("videoModal");
  var modalVideo = document.getElementById("modalVideo");

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (modalVideo) { modalVideo.pause(); modalVideo.removeAttribute("src"); modalVideo.load(); }
  }

  if (modal && modalVideo) {
    document.querySelectorAll("[data-video-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        modalVideo.src = btn.getAttribute("data-video-modal");
        modal.hidden = false;
        modal.classList.add("open");
        document.body.classList.add("no-scroll");
        var p = modalVideo.play();
        if (p && p.catch) p.catch(function () {});
        modal.querySelector(".video-modal-close").focus();
      });
    });
    modal.querySelectorAll("[data-close-modal]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  }

  /* ---------- Radovi: filter po kategoriji ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var workItems = document.querySelectorAll(".work-item");

  function applyFilter(cat) {
    filterBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-filter") === cat ? "true" : "false");
    });
    workItems.forEach(function (item) {
      var cats = (item.getAttribute("data-cat") || "").split(/\s+/);
      item.hidden = cats.indexOf(cat) === -1;
    });
  }
  filterBtns.forEach(function (b) {
    b.addEventListener("click", function () { applyFilter(b.getAttribute("data-filter")); });
  });
  if (filterBtns.length) applyFilter(filterBtns[0].getAttribute("data-filter"));

  /* ---------- YouTube: iframe tek na klik ---------- */
  document.querySelectorAll(".yt[data-yt]").forEach(function (btn) {
    btn.setAttribute("aria-label", "Pusti video: " + (btn.getAttribute("data-title") || ""));
    btn.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube.com/embed/" + btn.getAttribute("data-yt") + "?autoplay=1&rel=0";
      iframe.title = btn.getAttribute("data-title") || "YouTube video";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      var holder = document.createElement("div");
      holder.className = "yt";
      holder.appendChild(iframe);
      btn.replaceWith(holder);
      iframe.focus();
    });
  });

  /* ---------- Instagram: skripta se učitava kad sekcija priđe ekranu ---------- */
  var igBlocks = document.querySelectorAll(".instagram-media");
  if (igBlocks.length) {
    var igLoaded = false;
    var loadIg = function () {
      if (igLoaded) return;
      igLoaded = true;
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://www.instagram.com/embed.js";
      document.body.appendChild(s);
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (en) { return en.isIntersecting; })) { loadIg(); io.disconnect(); }
      }, { rootMargin: "600px 0px" });
      igBlocks.forEach(function (b) { io.observe(b); });
    } else {
      loadIg();
    }
  }
})();

(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!toggle || !nav) {
      return;
    }
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("nav-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      setMenu(!open);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  var year = document.getElementById("copyright-year");
  if (year) {
    var current = String(new Date().getFullYear());
    year.textContent = current;
    year.setAttribute("datetime", current);
  }

  var config = window.PRODLINEA_CONFIG || {};
  var email = typeof config.contactEmail === "string" ? config.contactEmail.trim() : "";
  var emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  if (!emailPattern.test(email)) {
    return;
  }

  var pending = document.querySelector("[data-contact-pending]");
  var ready = document.querySelector("[data-contact-ready]");
  var link = document.querySelector("[data-contact-link]");
  var address = document.querySelector("[data-contact-address]");

  if (link) {
    link.setAttribute("href", "mailto:" + email);
  }
  if (address) {
    address.textContent = email;
  }
  if (pending) {
    pending.hidden = true;
  }
  if (ready) {
    ready.hidden = false;
  }
})();

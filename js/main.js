(function () {
  var config = window.PRODLINEA_CONFIG || {};
  var emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  var httpPattern = /^https?:\/\/[^\s]+$/i;

  var year = document.getElementById("copyright-year");
  if (year) {
    var current = String(new Date().getFullYear());
    year.textContent = current;
    year.setAttribute("datetime", current);
  }

  // Booking links: a booking page if one is set, otherwise an email with the offer as the subject.
  var email = typeof config.contactEmail === "string" ? config.contactEmail.trim() : "";
  var booking = typeof config.bookingUrl === "string" ? config.bookingUrl.trim() : "";
  document.querySelectorAll("[data-booking]").forEach(function (link) {
    if (httpPattern.test(booking)) {
      link.setAttribute("href", booking);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    } else if (emailPattern.test(email)) {
      link.setAttribute("href", "mailto:" + email + "?subject=" + encodeURIComponent("Number Review"));
    } else {
      link.setAttribute("href", "#contact");
    }
  });
  if (emailPattern.test(email)) {
    document.querySelectorAll("[data-email]").forEach(function (link) {
      link.setAttribute("href", "mailto:" + email);
      link.textContent = email;
    });
  }

  var root = document.documentElement;
  root.classList.remove("no-js");

  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The reel of real screens loops, so its images are repeated once.
  var reel = document.querySelector("[data-reel]");
  if (reel && !reduceMotion) {
    Array.prototype.slice.call(reel.children).forEach(function (img) {
      var copy = img.cloneNode(true);
      copy.setAttribute("alt", "");
      copy.setAttribute("aria-hidden", "true");
      copy.setAttribute("data-clone", "");
      copy.setAttribute("loading", "lazy");
      reel.appendChild(copy);
    });
  }

  if (reduceMotion || !("IntersectionObserver" in window)) return;
  root.classList.add("js");

  var items = document.querySelectorAll(".reveal");
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });
  items.forEach(function (el, index) {
    el.style.transitionDelay = (index % 4) * 70 + "ms";
    observer.observe(el);
  });
})();

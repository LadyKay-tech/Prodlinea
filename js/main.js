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

  var email = typeof config.contactEmail === "string" ? config.contactEmail.trim() : "";
  var booking = typeof config.bookingUrl === "string" ? config.bookingUrl.trim() : "";
  var destination = "/#contact";
  var bookingReady = httpPattern.test(booking);

  if (bookingReady) {
    destination = booking;
  } else if (emailPattern.test(email)) {
    destination = "mailto:" + email;
  }

  document.querySelectorAll("[data-booking]").forEach(function (link) {
    link.setAttribute("href", destination);
    if (bookingReady) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  });

  var social = document.querySelector("[data-social]");
  if (social) {
    var xUrl = typeof config.xUrl === "string" ? config.xUrl.trim() : "";
    var linkedinUrl = typeof config.linkedinUrl === "string" ? config.linkedinUrl.trim() : "";

    if (httpPattern.test(xUrl)) {
      var xLink = document.createElement("a");
      xLink.href = xUrl;
      xLink.target = "_blank";
      xLink.rel = "noopener noreferrer";
      xLink.textContent = "X";
      social.appendChild(xLink);
    }

    if (httpPattern.test(linkedinUrl)) {
      var linkedIn = document.createElement("a");
      linkedIn.href = linkedinUrl;
      linkedIn.target = "_blank";
      linkedIn.rel = "noopener noreferrer";
      linkedIn.textContent = "LinkedIn";
      social.appendChild(linkedIn);
    }
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    var reveals = document.querySelectorAll(".reveal");
    if (reveals.length) {
      document.documentElement.classList.add("reveal-ready");
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.2 });
      reveals.forEach(function (item) {
        observer.observe(item);
      });
    }
  }
})();

(function () {
  var config = window.PRODLINEA_CONFIG || {};
  var emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  var httpPattern = /^https?:\/\/[^\s]+$/i;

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

  var header = document.querySelector(".site-header");

  function paintHeader() {
    if (!header) {
      return;
    }
    var solid = window.scrollY > 8 || document.body.classList.contains("nav-open");
    header.classList.toggle("is-solid", solid);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
      paintHeader();
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenu(false);
        paintHeader();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        paintHeader();
        toggle.focus();
      }
    });
  }

  paintHeader();
  window.addEventListener("scroll", paintHeader, { passive: true });

  var year = document.getElementById("copyright-year");
  if (year) {
    var current = String(new Date().getFullYear());
    year.textContent = current;
    year.setAttribute("datetime", current);
  }

  var email = typeof config.contactEmail === "string" ? config.contactEmail.trim() : "";
  var emailReady = emailPattern.test(email);
  var booking = typeof config.bookingUrl === "string" ? config.bookingUrl.trim() : "";
  var bookingReady = httpPattern.test(booking);
  var destination = "/#contact";

  if (bookingReady) {
    destination = booking;
  } else if (emailReady) {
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

  var pending = document.querySelector("[data-contact-pending]");
  var ready = document.querySelector("[data-contact-ready]");
  var address = document.querySelector("[data-contact-address]");
  if (emailReady) {
    if (address) {
      address.textContent = email;
      address.setAttribute("href", "mailto:" + email);
    }
    if (pending) {
      pending.hidden = true;
    }
    if (ready) {
      ready.hidden = false;
    }
  }

  var figure = typeof config.speedFigure === "string" ? config.speedFigure.trim() : "";
  var speed = document.getElementById("speed-promise");
  if (speed && figure) {
    speed.textContent = "From discovery to a shipped product in " + figure + ".";
  }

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
    } else {
      var soon = document.createElement("span");
      soon.textContent = "LinkedIn coming soon";
      social.appendChild(soon);
    }
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!reduceMotion) {
    var reveals = document.querySelectorAll(".reveal, .process");
    if ("IntersectionObserver" in window && reveals.length) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0.2 });
      reveals.forEach(function (item) {
        observer.observe(item);
      });
    } else {
      reveals.forEach(function (item) {
        item.classList.add("is-inview");
      });
    }
  }

  if (!reduceMotion) {
    var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    document.querySelectorAll("[data-shuffle]").forEach(function (el, index) {
      var finalText = el.textContent;
      var frame = 0;
      var frames = 10;
      function tick() {
        if (frame >= frames) {
          el.textContent = finalText;
          return;
        }
        var shown = "";
        for (var i = 0; i < finalText.length; i++) {
          var ch = finalText.charAt(i);
          if (!/[A-Za-z]/.test(ch) || frame > i + 3) {
            shown += ch;
          } else {
            shown += glyphs.charAt(Math.floor(Math.random() * glyphs.length));
          }
        }
        el.textContent = shown;
        frame += 1;
        window.setTimeout(tick, 38);
      }
      window.setTimeout(tick, 50 + index * 28);
    });
  }

  var label = document.querySelector(".cursor-label");
  if (label && finePointer && !reduceMotion) {
    var lx = 0;
    var ly = 0;
    var cx = 0;
    var cy = 0;
    var labelRunning = false;
    function moveLabel() {
      cx += (lx - cx) * 0.22;
      cy += (ly - cy) * 0.22;
      label.style.transform = "translate(" + cx + "px, " + cy + "px)";
      if (Math.abs(lx - cx) > 0.5 || Math.abs(ly - cy) > 0.5) {
        window.requestAnimationFrame(moveLabel);
      } else {
        labelRunning = false;
      }
    }
    window.addEventListener("pointermove", function (event) {
      lx = event.clientX + 18;
      ly = event.clientY + 18;
      if (!labelRunning) {
        labelRunning = true;
        window.requestAnimationFrame(moveLabel);
      }
    }, { passive: true });
    document.addEventListener("pointerover", function (event) {
      var target = event.target.closest("a, button");
      if (!target) {
        label.hidden = true;
        return;
      }
      label.textContent = target.getAttribute("data-cursor") || "Open";
      label.hidden = false;
    });
    document.addEventListener("pointerout", function (event) {
      var target = event.target.closest("a, button");
      if (target && !target.contains(event.relatedTarget)) {
        label.hidden = true;
      }
    });
  }

  if (!reduceMotion && finePointer) {
    var targetY = window.scrollY;
    var currentY = window.scrollY;
    var scrolling = false;
    var fromWheel = false;
    function maxScroll() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }
    function smoothStep() {
      currentY += (targetY - currentY) * 0.16;
      if (Math.abs(targetY - currentY) < 0.6) {
        currentY = targetY;
        fromWheel = true;
        window.scrollTo(0, currentY);
        fromWheel = false;
        scrolling = false;
        return;
      }
      fromWheel = true;
      window.scrollTo(0, currentY);
      fromWheel = false;
      window.requestAnimationFrame(smoothStep);
    }
    window.addEventListener("wheel", function (event) {
      if (event.ctrlKey || document.body.classList.contains("nav-open")) {
        return;
      }
      event.preventDefault();
      targetY = Math.max(0, Math.min(maxScroll(), targetY + event.deltaY));
      if (!scrolling) {
        scrolling = true;
        window.requestAnimationFrame(smoothStep);
      }
    }, { passive: false });
    window.addEventListener("scroll", function () {
      if (fromWheel) {
        return;
      }
      targetY = window.scrollY;
      currentY = window.scrollY;
    }, { passive: true });
  }
})();

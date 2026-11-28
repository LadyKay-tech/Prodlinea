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
  var xUrl = typeof config.xUrl === "string" ? config.xUrl.trim() : "";
  var external = httpPattern.test(xUrl) ? xUrl : "https://x.com/Prodlinea";

  document.querySelectorAll("[data-booking]").forEach(function (link) {
    if (emailPattern.test(email)) {
      link.setAttribute("href", "mailto:" + email);
      link.removeAttribute("target");
      link.removeAttribute("rel");
    } else {
      link.setAttribute("href", external);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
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
  var root = document.documentElement;
  root.classList.remove("no-js");
  var canReveal = !reduceMotion && "IntersectionObserver" in window;
  if (canReveal) root.classList.add("js");

  var header = document.querySelector(".site-header");
  if (!canReveal) {
    window.addEventListener("scroll", function () {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    }, { passive: true });
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    return;
  }

  var ease = "cubic-bezier(0.22, 1, 0.36, 1)";
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var pointer = { x: 0, y: 0 };
  var smooth = { x: 0, y: 0 };

  function show(el, delay) {
    if (!el) return;
    el.style.transitionDelay = delay + "ms";
    el.classList.add("is-in");
  }

  var intro = document.querySelectorAll(".line, .hero-line, .hero .pill");
  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(function () {
      intro.forEach(function (el, index) {
        show(el, index * 80);
      });
      var line = document.querySelector(".draw");
      if (line) {
        line.style.transitionDelay = "480ms";
        line.classList.add("is-drawn");
      }
    });
  });

  var groups = Array.prototype.map.call(document.querySelectorAll(".float"), function (el, index) {
    return {
      el: el,
      ox: index === 1 ? 18 : -16,
      oy: 16 + index * 6,
      amp: 5 + index,
      speed: 0.35 + index * 0.08,
      depth: 4 + index * 2
    };
  });
  var started = performance.now();

  function tick(now) {
    var t = (now - started) / 1000;
    if (finePointer) {
      smooth.x += (pointer.x - smooth.x) * 0.08;
      smooth.y += (pointer.y - smooth.y) * 0.08;
    }
    groups.forEach(function (group, index) {
      var local = Math.min(1, Math.max(0, (now - started - index * 80) / 700));
      var eased = 1 - Math.pow(1 - local, 3);
      var idleX = Math.cos(t * group.speed + index) * group.amp * 0.35;
      var idleY = Math.sin(t * group.speed + index) * group.amp;
      var shiftX = finePointer ? smooth.x * 0.012 * group.depth : 0;
      var shiftY = finePointer ? smooth.y * 0.012 * group.depth : 0;
      var x = group.ox * (1 - eased) + idleX + shiftX;
      var y = group.oy * (1 - eased) + idleY + shiftY;
      group.el.style.opacity = String(eased);
      group.el.style.transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0)";
    });
    window.requestAnimationFrame(tick);
  }
  window.requestAnimationFrame(tick);

  function inView(el) {
    var box = el.getBoundingClientRect();
    return box.top < window.innerHeight * 0.92 && box.bottom > 0;
  }

  document.querySelectorAll(".reveal").forEach(function (el, index) {
    if (inView(el)) show(el, (index % 4) * 80);
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        show(entry.target, 0);
        observer.unobserve(entry.target);
        if (entry.target.id === "how") {
          document.querySelectorAll(".node").forEach(function (node) {
            node.classList.add("is-drawn");
          });
        }
      });
    }, { rootMargin: "0px 0px 12% 0px", threshold: 0.01 });
    document.querySelectorAll(".reveal").forEach(function (el) {
      if (!el.classList.contains("is-in")) observer.observe(el);
    });
    var how = document.getElementById("how");
    if (how) {
      if (inView(how)) document.querySelectorAll(".node").forEach(function (node) { node.classList.add("is-drawn"); });
      else observer.observe(how);
    }
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { show(el, 0); });
    document.querySelectorAll(".node").forEach(function (node) { node.classList.add("is-drawn"); });
  }

  document.querySelectorAll(".tile").forEach(function (tile) {
    tile.addEventListener("pointermove", function (event) {
      var box = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", (event.clientX - box.left) + "px");
      tile.style.setProperty("--my", (event.clientY - box.top) + "px");
    }, { passive: true });
  });

  var scrollItems = document.querySelectorAll("[data-scroll]");
  var scrollTicking = false;
  function updateDeck() {
    document.querySelectorAll("[data-deck]").forEach(function (deck) {
      if (deck.closest(".statement")) return;
      var items = deck.querySelectorAll(".deck-item");
      items.forEach(function (item, index) {
        var face = item.querySelector(".deck-face");
        var next = items[index + 1];
        if (!face) return;
        if (!next) {
          face.style.transform = "none";
          face.style.opacity = "1";
          return;
        }
        var currentTop = item.getBoundingClientRect().top;
        var nextTop = next.getBoundingClientRect().top;
        var travel = Math.max(face.offsetHeight * 0.85, 1);
        var progress = 1 - Math.min(1, Math.max(0, (nextTop - currentTop) / travel));
        var scale = 1 - progress * 0.06;
        if (scale < 0.94) scale = 0.94;
        var fade = 1 - progress * 0.18;
        face.style.transform = "scale(" + scale.toFixed(3) + ")";
        face.style.opacity = fade.toFixed(3);
      });
    });
  }
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    scrollItems.forEach(function (el) {
      if (el.classList.contains("reveal") && !el.classList.contains("is-in")) return;
      var box = el.getBoundingClientRect();
      var mid = (box.top + box.height / 2) / window.innerHeight;
      var closeness = Math.max(0, 1 - Math.abs(mid - 0.45) * 1.15);
      var scale = 0.985 + closeness * 0.015;
      var fade = 0.82 + closeness * 0.18;
      el.style.transform = "scale(" + scale.toFixed(3) + ")";
      el.style.opacity = fade.toFixed(3);
    });
    updateDeck();
    scrollTicking = false;
  }
  window.addEventListener("scroll", function () {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();

  if (finePointer) {
    window.addEventListener("pointermove", function (event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    }, { passive: true });
  }
})();

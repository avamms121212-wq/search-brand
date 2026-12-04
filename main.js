/* Search brand site — interactions */

(function () {
  "use strict";

  // ---- Year in footer ----
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---- Mobile nav ----
  var toggle = document.getElementById("navToggle");
  var mobileNav = document.getElementById("mobileNav");

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.hasAttribute("hidden");
      if (open) {
        mobileNav.removeAttribute("hidden");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "关闭菜单");
      } else {
        mobileNav.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "打开菜单");
      }
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "打开菜单");
      });
    });
  }

  // ---- Typing effect in hero mock ----
  var typedEl = document.getElementById("typedText");
  var phrases = [
    "搜索：跨境电商选品机会",
    "Search: how to reduce ACoS",
    "搜索：本周经营复盘要点",
    "Search: best niche products 2026"
  ];

  if (typedEl) {
    var phraseIndex = 0;
    var charIndex = 0;
    var deleting = false;
    var pause = 0;

    function tick() {
      var current = phrases[phraseIndex];

      if (pause > 0) {
        pause -= 1;
        window.setTimeout(tick, 60);
        return;
      }

      if (!deleting) {
        charIndex += 1;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          deleting = true;
          pause = 28; // ~1.7s hold
        }
      } else {
        charIndex -= 1;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          pause = 6;
        }
      }

      var delay = deleting ? 36 : 70;
      window.setTimeout(tick, delay);
    }

    // Respect reduced motion: show first phrase statically
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      typedEl.textContent = phrases[0];
    } else {
      tick();
    }
  }

  // ---- Contact form (front-end only demo) ----
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = form.elements.namedItem("name");
      var emailInput = form.elements.namedItem("email");
      var messageInput = form.elements.namedItem("message");

      [nameInput, emailInput, messageInput].forEach(function (el) {
        if (el) el.classList.remove("invalid");
      });

      var valid = true;

      if (nameInput && !String(nameInput.value).trim()) {
        nameInput.classList.add("invalid");
        valid = false;
      }

      if (emailInput) {
        var email = String(emailInput.value).trim();
        var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!emailOk) {
          emailInput.classList.add("invalid");
          valid = false;
        }
      }

      if (messageInput && !String(messageInput.value).trim()) {
        messageInput.classList.add("invalid");
        valid = false;
      }

      if (!note) return;

      if (!valid) {
        note.textContent = "请填写完整且正确的信息。";
        note.className = "form-note err";
        return;
      }

      // Front-end only: no backend wired yet.
      note.textContent = "已收到你的留言（演示环境，未实际发送到服务器）。";
      note.className = "form-note ok";
      form.reset();
    });
  }

  // ---- Header shadow on scroll ----
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 8) {
        header.style.boxShadow = "0 8px 24px rgba(0,0,0,0.25)";
      } else {
        header.style.boxShadow = "none";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();

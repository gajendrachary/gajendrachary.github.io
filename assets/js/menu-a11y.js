(function () {
  "use strict";

  function setupMobileMenu() {
    var openBtn = document.getElementById("mobile-menu-button");
    var closeBtn = document.getElementById("mobile-menu-close");
    var panel = document.getElementById("mobile-menu-panel");
    if (!openBtn || !panel) return;

    function isOpen() {
      return !panel.hasAttribute("hidden");
    }

    function openMenu() {
      panel.removeAttribute("hidden");
      openBtn.setAttribute("aria-expanded", "true");
      if (closeBtn) closeBtn.focus();
    }

    function closeMenu(restoreFocus) {
      panel.setAttribute("hidden", "");
      openBtn.setAttribute("aria-expanded", "false");
      if (restoreFocus) openBtn.focus();
    }

    openBtn.addEventListener("click", function () {
      if (isOpen()) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        closeMenu(true);
      });
    }

    panel.querySelectorAll("a[href]").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    panel.querySelectorAll("[data-submenu-toggle]").forEach(function (btn) {
      var target = document.getElementById(btn.getAttribute("data-submenu-toggle"));
      if (!target) return;
      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", expanded ? "false" : "true");
        target.hidden = expanded;
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        closeMenu(true);
      }
    });

    document.addEventListener("click", function (event) {
      if (!isOpen()) return;
      if (panel.contains(event.target) || openBtn.contains(event.target)) return;
      closeMenu(false);
    });
  }

  function setupDesktopDropdowns() {
    document.querySelectorAll(".nested-menu").forEach(function (menu) {
      var trigger = menu.querySelector("[aria-haspopup]");
      if (!trigger) return;
      var setExpanded = function (expanded) {
        trigger.setAttribute("aria-expanded", expanded ? "true" : "false");
      };
      trigger.addEventListener("click", function () {
        var expanded = trigger.getAttribute("aria-expanded") === "true";
        setExpanded(!expanded);
      });
      menu.addEventListener("mouseenter", function () {
        setExpanded(true);
      });
      menu.addEventListener("mouseleave", function () {
        setExpanded(false);
      });
      menu.addEventListener("focusin", function () {
        setExpanded(true);
      });
      menu.addEventListener("focusout", function (event) {
        if (!menu.contains(event.relatedTarget)) setExpanded(false);
      });
      menu.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          setExpanded(false);
          trigger.focus();
        }
      });
    });
  }

  function init() {
    setupMobileMenu();
    setupDesktopDropdowns();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

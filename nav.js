// Header dropdowns: click to open, click outside or press Escape to close.
(function () {
  var triggers = Array.prototype.slice.call(document.querySelectorAll(".nav-trigger"));

  function closeAll(except) {
    triggers.forEach(function (trigger) {
      if (trigger === except) return;
      trigger.setAttribute("aria-expanded", "false");
      var menu = document.getElementById(trigger.getAttribute("aria-controls"));
      if (menu) menu.hidden = true;
    });
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.stopPropagation();
      var willOpen = trigger.getAttribute("aria-expanded") !== "true";
      closeAll(trigger);
      trigger.setAttribute("aria-expanded", String(willOpen));
      var menu = document.getElementById(trigger.getAttribute("aria-controls"));
      if (menu) menu.hidden = !willOpen;
    });
  });

  // Mobile hamburger: opens and closes the stacked menu panel.
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      var willOpen = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
      toggle.setAttribute("aria-label", willOpen ? "Close menu" : "Open menu");
    });
  }

  document.addEventListener("click", function () { closeAll(null); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeAll(null);
  });
})();

(function () {
  var btn = document.getElementById("navToggle");
  var panel = document.getElementById("mobileNav");
  var backdrop = document.getElementById("navBackdrop");
  var firstLink = panel ? panel.querySelector("a") : null;
  if (!btn || !panel) return;
  function closeNav(restoreFocus) {
    panel.setAttribute("hidden", "");
    if (backdrop) backdrop.setAttribute("hidden", "");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Open menu");
    if (restoreFocus && panel.contains(document.activeElement)) btn.focus();
  }
  function openNav() {
    panel.removeAttribute("hidden");
    if (backdrop) backdrop.removeAttribute("hidden");
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-label", "Close menu");
    if (firstLink) firstLink.focus();
  }
  btn.addEventListener("click", function () {
    panel.hasAttribute("hidden") ? openNav() : closeNav(true);
  });
  panel.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { closeNav(false); });
  });
  if (backdrop) backdrop.addEventListener("click", function () { closeNav(true); });
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav(true);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) closeNav();
  });
  window.addEventListener("scroll", function () {
    document.querySelector(".nav").classList.toggle("scrolled", window.scrollY > 12);
  }, { passive: true });
})();

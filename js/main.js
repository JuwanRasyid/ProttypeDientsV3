// Small helpers shared by every page.

// Phone menu: open and close the top menu
document.addEventListener("DOMContentLoaded", function () {
  var topbar = document.querySelector(".topbar");
  var menuBtn = document.querySelector(".menu-btn");
  if (topbar && menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = topbar.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Fill any element with data-student="name" etc. from the fake data
  if (window.DIENST && DIENST.featuredStudent) {
    var s = DIENST.featuredStudent;
    var values = {
      name: s.name,
      initials: s.initials,
      badge: s.badge,
      rating: s.rating.toFixed(1),
      gigs: s.gigsDone
    };
    document.querySelectorAll("[data-student]").forEach(function (el) {
      var key = el.getAttribute("data-student");
      if (values[key] !== undefined) el.textContent = values[key];
    });
  }
});

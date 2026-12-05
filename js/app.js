// Shared parts of every student screen: top menu, bell, settings menu,
// phone tab bar and small pop-up messages ("toasts").
// Each page says which menu item is active with <body data-page="find|surveys|gigs|messages|me">.

(function () {
  var D = window.DIENST;
  var page = document.body.getAttribute("data-page") || "";
  var me = D.me();

  var I = {
    find: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    surveys: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 13l2 2 4-4"/></svg>',
    gigs: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>',
    messages: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg>',
    me: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg>',
    gear: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>',
    chat: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg>',
    star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    money: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.5c0-1.4-1.3-2-3-2s-3 .8-3 2.2c0 3 6 1.6 6 4.6 0 1.4-1.3 2.2-3 2.2s-3-.7-3-2"/></svg>'
  };
  I.survey = I.surveys;

  // Unread chats = chats marked unread in the data, minus the ones opened in this demo
  var read = D.store.get("Read", []);
  var unread = D.chats.filter(function (c) { return c.unread && read.indexOf(c.id) === -1; }).length;
  D.unreadCount = unread;
  var count = unread ? ' <span class="nav-count">' + unread + "</span>" : "";

  function navLink(key, href, label, icon) {
    var on = page === key;
    return '<a href="' + href + '"' + (on ? ' class="active" aria-current="page"' : "") + ">" + (on ? icon : "") + label + (key === "messages" ? count : "") + "</a>";
  }

  var notes = D.notifications.map(function (n) {
    return '<a class="drop-item" href="' + n.href + '"><span class="drop-icon ' + n.kind + '">' + (I[n.kind] || I.chat) + "</span>" +
      "<span>" + n.text + "<small>" + n.time + "</small></span></a>";
  }).join("");

  var header =
    '<header class="app-top">' +
      '<a href="student-home.html" class="logo"><img src="images/logo-dienst.png" alt="Dienst" width="427" height="77"></a>' +
      '<nav class="pill-nav" aria-label="Student menu">' +
        navLink("find", "student-home.html", "Find work", I.find) +
        navLink("surveys", "surveys.html", "Surveys", I.surveys) +
        navLink("gigs", "my-gigs.html", "My gigs", I.gigs) +
        navLink("messages", "messages.html", "Messages", I.messages) +
      "</nav>" +
      '<div class="top-tools">' +
        // + Post: students can hire too (README: clients can be anyone, students included)
        '<div class="drop">' +
          '<button class="btn btn-primary btn-pill post-btn" type="button" aria-expanded="false" aria-label="Post a gig or survey" data-drop>' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span>Post</span></button>' +
          '<div class="drop-menu" hidden>' +
            '<div class="drop-head"><strong>Need something done?</strong></div>' +
            '<a class="drop-item" href="post-gig.html"><span class="drop-icon">' + I.gigs + '</span><span><strong>Post a gig</strong><small>Hire another verified student</small></span></a>' +
            '<a class="drop-item" href="post-survey.html"><span class="drop-icon survey">' + I.surveys + '</span><span><strong>Post a survey</strong><small>Get respondents for your thesis or research</small></span></a>' +
          "</div>" +
        "</div>" +
        '<div class="drop">' +
          '<button class="icon-btn" type="button" aria-label="Notifications" aria-expanded="false" data-drop>' + I.bell + '<span class="dot"></span></button>' +
          '<div class="drop-menu drop-wide" hidden><div class="drop-head"><strong>Notifications</strong><span>' + D.notifications.length + " new</span></div>" + notes + "</div>" +
        "</div>" +
        '<div class="drop">' +
          '<button class="icon-btn" type="button" aria-label="Settings" aria-expanded="false" data-drop>' + I.gear + "</button>" +
          '<div class="drop-menu" hidden>' +
            '<div class="drop-head"><strong>' + D.esc(me.short) + "</strong><span>Verified student</span></div>" +
            '<a class="drop-link" href="profile.html">My public profile</a>' +
            '<a class="drop-link" href="survey-profile.html">Survey profile (private)</a>' +
            '<a class="drop-link" href="my-gigs.html#done">Certificates</a>' +
            '<button class="drop-link" type="button" id="reset-demo">Reset demo</button>' +
            '<a class="drop-link danger" href="index.html" id="log-out">Log out</a>' +
          "</div>" +
        "</div>" +
        '<a class="avatar avatar-sm" href="profile.html" id="me-avatar" aria-label="My profile">' + D.esc(me.initials) + "</a>" +
      "</div>" +
    "</header>";

  function tab(key, href, label, icon) {
    var on = page === key;
    return '<a href="' + href + '"' + (on ? ' class="active" aria-current="page"' : "") + ">" + icon.replace(/width="16" height="16"/, 'width="22" height="22"') + label + "</a>";
  }
  var tabs =
    '<nav class="bottom-tabs" aria-label="Student menu">' +
      tab("find", "student-home.html", "Find work", I.find) +
      tab("surveys", "surveys.html", "Surveys", I.surveys) +
      tab("gigs", "my-gigs.html", "My gigs", I.gigs) +
      tab("messages", "messages.html", "Messages", I.messages) +
      tab("me", "profile.html", "Me", I.me) +
    "</nav>";

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", tabs + '<div class="toast" id="toast" role="status" aria-live="polite"></div>');

  // Dropdown menus (bell + settings)
  function closeAll(except) {
    Array.prototype.forEach.call(document.querySelectorAll(".drop"), function (d) {
      if (d === except) return;
      d.querySelector(".drop-menu").hidden = true;
      d.querySelector("[data-drop]").setAttribute("aria-expanded", "false");
    });
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-drop]");
    if (btn) {
      var drop = btn.parentNode;
      var menu = drop.querySelector(".drop-menu");
      closeAll(drop);
      menu.hidden = !menu.hidden;
      btn.setAttribute("aria-expanded", String(!menu.hidden));
      if (btn.querySelector(".dot")) btn.querySelector(".dot").remove();
      return;
    }
    if (!e.target.closest(".drop-menu")) closeAll();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });

  // Reset demo: clear everything the demo saved, so the pitch starts fresh
  document.getElementById("reset-demo").addEventListener("click", function () {
    ["Saved", "Applied", "Delivered", "Approved", "Reviewed", "Chats", "Read", "SurveysDone", "SurveyProfile", "Posted", "PostedSurveys"].forEach(function (k) {
      try { localStorage.removeItem("dienst" + k); } catch (e) { /* ignore */ }
    });
    location.reload();
  });
  document.getElementById("log-out").addEventListener("click", function () {
    try { localStorage.removeItem("dienstUser"); } catch (e) { /* ignore */ }
  });

  // Toast: DIENST.toast("Saved!")
  var timer;
  D.toast = function (msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  };

  // Star rows: ★★★★☆
  D.stars = function (n) {
    var full = Math.round(n);
    return '<span class="stars" aria-label="' + n + ' out of 5">' + "★★★★★".slice(0, full) + '<span class="off">' + "★★★★★".slice(full) + "</span></span>";
  };
})();

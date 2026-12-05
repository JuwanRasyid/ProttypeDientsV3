// Client home (4a) and brand-new client (4b, open with ?new=1).
// The account type (Just me / Small business or org / Company) comes from sign up
// and only changes names, numbers and the "Account" card. Same page for everyone.

(function () {
  var D = window.DIENST, esc = D.esc, C = D.client;
  function $(s) { return document.querySelector(s); }

  // A brand-new client stays "new" until they log in again (Log in clears it)
  if (new URLSearchParams(location.search).get("new") === "1") D.store.set("ClientNew", true);
  var isNew = D.store.get("ClientNew", false);
  var posted = D.store.get("Posted", []);
  var H = C.home;
  var first = (C.person || "there").split(" ")[0];

  // ---------- head ----------
  var typePill = '<span class="pill ' + (C.type === "company" ? "dark" : "grey") + ' type-pill">' + esc(C.label) + "</span>";
  $("#title").innerHTML = "My gigs" + typePill;
  $("#greeting").textContent = isNew
    ? "Welcome to Dienst, " + first + "! Let's get your first gig made."
    : "Hi " + first + ", here's what's happening" + (C.type === "personal" ? "." : " at " + C.name + ".");

  if (isNew && !posted.length) {
    $("#empty").hidden = false;
    $("#full").hidden = true;
    return;
  }

  // ---------- numbers ----------
  var gigs = (isNew ? [] : H.gigs.slice());
  var S = isNew ? { spentThisMonth: 0, hired: 0, rating: null, reviews: 0 } : H.stats;
  var open = posted.length + gigs.filter(function (g) { return g.status === "open"; }).length;
  var prog = gigs.filter(function (g) { return g.status === "progress"; }).length;
  var waiting = gigs.filter(function (g) { return g.status === "delivered"; }).length;
  $("#s-active").textContent = open + prog + waiting;
  $("#s-active-sub").textContent = open + " open · " + prog + " in progress · " + waiting + " to approve";
  $("#s-spent").textContent = D.rupiahShort(S.spentThisMonth) || "Rp 0";
  $("#s-hired").textContent = S.hired;
  $("#r-num").textContent = S.rating ? S.rating.toFixed(1) : "New";
  $("#r-stars").innerHTML = S.rating ? D.stars(S.rating) : "";
  $("#r-count").textContent = S.reviews ? S.reviews + " reviews from students" : "No reviews yet. Students rate you after each gig.";

  // ---------- gig cards ----------
  var revision = D.store.get("Revision", false);
  var approved = D.store.get("ClientApproved", false);
  var reviewed = D.store.get("ClientReviewed", null);
  var hired = D.store.get("Hired", null);

  // After Checkout: the open gig becomes "in progress" with the hired student
  if (hired && !isNew) {
    var who = D.applicant(hired.studentId);
    gigs = gigs.map(function (g) {
      if (g.status !== "open") return g;
      return { status: "progress", title: g.title, student: who.name, studentRating: who.rating || 0, price: g.price, due: g.due,
        progress: 0, chat: who.id, justHired: hired };
    });
    S = { spentThisMonth: S.spentThisMonth + hired.total, hired: S.hired + 1, rating: S.rating, reviews: S.reviews };
    open -= 1; prog += 1;
    $("#s-active-sub").textContent = open + " open · " + prog + " in progress · " + waiting + " to approve";
    $("#s-spent").textContent = D.rupiahShort(S.spentThisMonth);
    $("#s-hired").textContent = S.hired;
  }

  function studentMini(g, extra) {
    return '<div class="student-mini"><span class="avatar">' + D.initials(g.student) + "</span>" +
      "<div><strong>" + esc(g.student) + ' <span class="pill green" style="margin-left:4px">Verified student</span></strong>' +
      "<small>" + (g.studentRating ? "★ " + g.studentRating.toFixed(1) : "New talent") + " · due " + esc(g.due) + " · " + D.rupiah(g.price) + "</small></div>" + (extra || "") + "</div>";
  }

  function card(g) {
    if (g.status === "open") {
      return '<article class="cgig">' +
        '<div class="cgig-top"><div><h3>' + esc(g.title) + '</h3><p class="cgig-meta"><span class="pill green">Open</span>posted ' + esc(g.posted) + " · " + D.rupiah(g.price) + " · due " + esc(g.due) + "</p></div></div>" +
        '<div class="counts"><div class="hot"><strong>' + g.applicants + "</strong><span>Applicants</span></div>" +
          "<div><strong>" + g.messaged + "</strong><span>Messaged</span></div><div><strong>" + g.hiredCount + "</strong><span>Hired</span></div></div>" +
        '<div class="cgig-actions">' + (g.applicants
          ? '<a class="btn btn-primary btn-pill" href="review-applicants.html">Review applicants <span class="arrow">→</span></a>'
          : '<span class="panel-sub" style="margin-right:auto">Verified students usually apply within a day.</span>') +
        "</div></article>";
    }
    if (g.status === "progress") {
      return '<article class="cgig">' +
        '<div class="cgig-top"><div><h3>' + esc(g.title) + '</h3><p class="cgig-meta"><span class="pill">In progress</span>' + (g.justHired ? "Hired " + esc(g.justHired.date) + " · paid " + D.rupiah(g.justHired.total) + " via " + esc(g.justHired.method) : g.progress + "% done") + "</p></div></div>" +
        studentMini(g, '<div class="progress-line"><span style="width:' + g.progress + '%"></span></div>') +
        '<div class="cgig-actions"><a class="btn btn-outline btn-pill" href="messages.html?c=' + g.chat + '">Chat</a></div></article>';
    }
    // delivered: waiting for the client
    var state = reviewed
      ? '<span class="pill green">Done · both reviews in · certificate made</span>'
      : approved
      ? '<span class="pill green">Approved · paid to ' + esc(g.student) + "</span>"
      : revision ? '<span class="pill">Revision asked · ' + esc(g.student) + " is fixing it</span>"
      : '<span class="pill peach">Delivered ' + esc(g.delivered) + " · waiting for you</span>";
    var actions = reviewed
      ? '<a class="btn btn-outline btn-pill" href="profile.html?s=' + g.chat + '">View profile</a><a class="btn btn-primary btn-pill" href="certificate.html?id=DN-0163">See certificate</a>'
      : approved
      ? '<a class="btn btn-primary btn-pill" href="client-review.html">Leave a review <span class="arrow">→</span></a>'
      : '<button class="btn btn-outline btn-pill" type="button" id="ask-revision"' + (revision ? " disabled" : "") + ">Ask revision</button>" +
        '<button class="btn btn-primary btn-pill" type="button" id="approve">Approve &amp; review</button>';
    return '<article class="cgig' + (approved ? "" : " waiting") + '">' +
      '<div class="cgig-top"><div><h3>' + esc(g.title) + '</h3><p class="cgig-meta">' + state + "</p></div></div>" +
      studentMini(g) +
      (approved ? "" : '<p class="panel-sub" style="margin:0">You have 3 days to approve or ask for 1 free revision. After that it is approved automatically.</p>') +
      '<div class="cgig-actions">' + actions + "</div></article>";
  }

  var postedCards = posted.map(function (p) {
    return card({ status: "open", title: p.title, posted: p.date, price: p.price, due: p.due, applicants: 0, messaged: 0, hiredCount: 0 });
  });
  $("#gig-cards").innerHTML = postedCards.concat(gigs.map(card)).join("");

  document.addEventListener("click", function (e) {
    var soon = e.target.closest("[data-soon]");
    if (soon) D.toast(soon.getAttribute("data-soon") + " comes next in the prototype.");
    if (e.target.closest("#ask-revision")) {
      D.store.set("Revision", true);
      D.toast("Revision asked. The student has 2 days to fix it.");
      setTimeout(function () { location.reload(); }, 900);
    }
    if (e.target.closest("#approve")) {
      D.store.set("ClientApproved", true);
      location.href = "client-review.html";
    }
  });

  // ---------- account card: what the account type changes ----------
  var acc;
  if (C.type === "company") {
    acc = '<p class="panel-sub" style="margin:0">Company account</p>' +
      '<h2 style="margin-top:6px">' + esc(C.name) + "</h2>" +
      '<p class="panel-sub">Posting real work for students, same as everyone. Gig price + 10% fee.</p>' +
      '<h3 class="side-h">Dienst for companies <span class="pill peach" style="margin-left:6px">Coming soon</span></h3>' +
      '<ul class="soon-list"><li>Scout students with proven, reviewed work</li><li>Team accounts: invite your HR and marketing team</li><li>One monthly invoice instead of paying per gig</li></ul>' +
      '<button class="btn btn-primary btn-pill btn-block" type="button" id="waitlist">Join the waitlist</button>';
  } else {
    acc = '<p class="panel-sub" style="margin:0">' + esc(D.clientTypes[C.type].long) + "</p>" +
      '<h2 style="margin-top:6px">' + esc(C.name) + "</h2>" +
      '<p class="panel-sub">Pay per gig, no subscription. Gig price + 10% fee, held until you approve.</p>' +
      '<p class="panel-sub" style="margin-top:12px">Hiring for a bigger company? Company tools (talent scouting, team accounts) are coming soon.</p>';
  }
  $("#account").innerHTML = acc;
  var wl = $("#waitlist");
  if (wl) wl.addEventListener("click", function () {
    wl.disabled = true;
    wl.textContent = "You're on the waitlist ✓";
    D.toast("Thanks! We'll contact " + C.name + " when company tools launch.");
  });
})();

// Student "My gigs": active gig (dark panel), applications and completed gigs.
// my-gigs.html#applied or #done opens that tab.

(function () {
  var D = window.DIENST, esc = D.esc;
  function $(s) { return document.querySelector(s); }

  var A = D.activeGig;
  var stage = D.activeStage();
  var delivered = D.store.get("Delivered", null);
  var CHECK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
  var BAG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>';
  var MEDAL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg>';

  // ---------- active gig panel ----------
  var html;
  var chatBtn = '<a class="btn btn-ghost-light btn-pill" href="messages.html?c=kopi-senja">Chat with ' + esc(A.client) + "</a>";
  if (stage === "working") {
    html = '<div class="active-big"><div>' +
      '<span class="pill dark" style="background:rgba(255,255,255,.12)">In progress · due ' + esc(A.due) + "</span>" +
      "<h2>" + esc(A.title) + "</h2>" +
      '<p class="panel-sub">for <strong style="color:#fff">' + esc(A.client) + "</strong> · " + D.rupiah(A.price) + " · started " + esc(A.started) + "</p>" +
      '<p class="panel-sub" style="margin-top:10px;max-width:560px">' + esc(A.brief) + "</p>" +
      '<div class="progress-line"><span style="width:' + A.progress + '%"></span></div>' +
      '<p class="muted-light" style="margin-top:8px">' + A.progress + "% done · " + esc(A.deliverable) + "</p>" +
      '</div><div class="active-actions">' + chatBtn +
      '<a class="btn btn-light btn-pill" href="deliver.html">Deliver work <span class="arrow">→</span></a></div></div>';
  } else if (stage === "delivered") {
    html = '<div class="active-big"><div>' +
      '<span class="pill peach">Delivered ' + esc(delivered.date) + " · waiting for the client</span>" +
      "<h2>" + esc(A.title) + "</h2>" +
      '<p class="panel-sub">' + esc(A.client) + " has 3 days to approve or ask for 1 revision. " + D.rupiah(A.price) + " is held by Dienst until then.</p>" +
      '<div class="progress-line"><span style="width:100%"></span></div>' +
      '</div><div class="active-actions">' + chatBtn +
      '<button class="btn btn-light btn-pill" type="button" id="demo-approve">Demo: client approves</button></div></div>';
  } else if (stage === "approved") {
    html = '<div class="active-big"><div>' +
      '<span class="pill green">Approved · ' + D.rupiah(A.price) + " paid to you</span>" +
      "<h2>" + esc(A.client) + " approved your work!</h2>" +
      '<p class="panel-sub">Rate ' + esc(A.client) + " too. Both reviews show once both are in, and then your certificate is made.</p>" +
      '</div><div class="active-actions"><a class="btn btn-light btn-pill" href="review.html">Leave a review <span class="arrow">→</span></a></div></div>';
  } else {
    html = '<div class="active-big"><div>' +
      '<span class="pill green">Certificate ready</span>' +
      "<h2>" + esc(A.title) + " is done. Nice work!</h2>" +
      '<p class="panel-sub">Both reviews are in. Your new certificate is on your profile. No active gig right now, so pick your next one.</p>' +
      '</div><div class="active-actions"><a class="btn btn-ghost-light btn-pill" href="certificate.html?id=DN-0160">See certificate</a>' +
      '<a class="btn btn-light btn-pill" href="student-home.html">Find work <span class="arrow">→</span></a></div></div>';
  }
  $("#active").innerHTML = html;
  var approve = $("#demo-approve");
  if (approve) approve.addEventListener("click", function () {
    D.store.set("Approved", true);
    location.href = "review.html";
  });

  // ---------- numbers ----------
  var done = D.completedAll();
  var extra = done.length - D.completed.length;        // 1 once the demo gig is reviewed
  var earned = D.studentStats.earnedByMonth.reduce(function (s, b) { return s + b.v; }, 0) + (stage === "approved" || stage === "reviewed" ? A.price : 0);
  $("#s-earned").textContent = D.rupiahShort(earned);
  $("#s-apps").textContent = (D.studentStats.applicationsPerWeek - D.appsLeft()) + " of " + D.studentStats.applicationsPerWeek;
  $("#s-certs").textContent = D.profile.certificates + extra;

  // ---------- applications ----------
  var stored = D.store.get("Applied", {});
  var apps = Object.keys(stored).filter(function (id) { return D.gig(id); }).map(function (id) {
    return { gigId: id, applied: stored[id].date, status: "sent", note: "Just sent. Clients usually answer within 2 days.", fresh: true };
  }).concat(D.applications);

  var STATUS = {
    sent: '<span class="pill grey">Sent</span>',
    shortlisted: '<span class="pill green">Shortlisted</span>',
    closed: '<span class="pill grey">Not picked</span>'
  };

  function appRows() {
    return apps.map(function (a) {
      var g = D.gig(a.gigId);
      return '<div class="row">' +
        '<span class="row-icon">' + BAG + "</span>" +
        '<span><a class="row-title" href="gig-detail.html?id=' + g.id + '" style="color:inherit">' + esc(g.title) + "</a>" +
        '<span class="row-sub">' + esc(g.client) + " · applied " + esc(a.applied) + " · due " + esc(g.due) + "</span></span>" +
        '<span class="row-end">' + STATUS[a.status] + '<span class="row-price">' + D.rupiah(g.price) + "</span></span>" +
        (a.note ? '<p class="row-note">' + esc(a.note) + (a.status === "shortlisted" ? ' <a href="messages.html?c=batik-sari">Open chat</a>' : "") + "</p>" : "") +
        "</div>";
    }).join("");
  }

  function doneRows() {
    return done.map(function (c) {
      return '<div class="row">' +
        '<span class="row-icon warm">' + MEDAL + "</span>" +
        '<span><span class="row-title">' + esc(c.title) + (c.fresh ? ' <span class="pill peach">New</span>' : "") + "</span>" +
        '<span class="row-sub">' + esc(c.client) + " · delivered " + esc(c.delivered) + " · " + D.stars(c.rating) + " " + c.rating.toFixed(1) + "</span></span>" +
        '<span class="row-end"><span class="row-price">' + D.rupiah(c.price) + "</span>" +
        '<a class="btn btn-outline btn-small btn-pill" href="certificate.html?id=' + c.cert + '">Certificate</a></span>' +
        '<p class="row-note">"' + esc(c.quote) + '"</p>' +
        "</div>";
    }).join("") + '<p class="demo-note" style="margin-top:6px">+ ' + (D.studentStats.gigsDone - D.completed.length) + " older gigs on your profile</p>";
  }

  // Gigs and surveys this student posted (students can hire too)
  var postedGigs = D.store.get("Posted", []);
  var postedSurveys = D.store.get("PostedSurveys", []);
  var CLIP = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 13l2 2 4-4"/></svg>';

  function postedRows() {
    var cta = '<div class="cta-strip"><div><strong>Need something done?</strong><span>Hire a verified student or get survey respondents.</span></div>' +
      '<div class="active-actions"><a class="btn btn-outline btn-pill" href="post-survey.html">Post a survey</a>' +
      '<a class="btn btn-primary btn-pill" href="post-gig.html">Post a gig</a></div></div>';
    if (!postedGigs.length && !postedSurveys.length) {
      return '<div class="empty-box"><strong>You haven\'t posted anything yet</strong>Students can hire too: a logo for your thrift shop, a video for your org, respondents for your thesis.</div>' + cta;
    }
    return postedGigs.map(function (p) {
      return '<div class="row">' +
        '<span class="row-icon">' + BAG + "</span>" +
        '<span><span class="row-title">' + esc(p.title) + "</span>" +
        '<span class="row-sub">' + esc(p.category) + " · posted " + esc(p.date) + " · due " + esc(p.due) + "</span></span>" +
        '<span class="row-end"><span class="pill green">Open</span><span class="row-price">' + D.rupiah(p.price) + "</span></span>" +
        '<p class="row-note"><strong>0</strong> applicants yet. Verified students usually apply within a day. You pay ' + D.rupiah(Math.round(p.price * 1.1)) + " when you hire.</p>" +
        "</div>";
    }).join("") + postedSurveys.map(function (s) {
      return '<div class="row">' +
        '<span class="row-icon warm">' + CLIP + "</span>" +
        '<span><span class="row-title">' + esc(s.title) + "</span>" +
        '<span class="row-sub">Survey · posted ' + esc(s.date) + " · " + s.minutes + " min · " + D.rupiah(s.pay) + " each</span></span>" +
        '<span class="row-end"><span class="pill green">Live</span><span class="row-price">0 / ' + s.respondents + "</span></span>" +
        '<p class="row-note">' + (s.targets.length ? "Targeting: " + esc(s.targets.join(", ")) + ". " : "Open to all verified students. ") + "Paid " + D.rupiah(s.total) + " (demo).</p>" +
        "</div>";
    }).join("") + cta;
  }

  $("#c-applied").textContent = apps.length;
  $("#c-done").textContent = done.length;
  $("#c-posted").textContent = postedGigs.length + postedSurveys.length;

  function show(tab) {
    Array.prototype.forEach.call(document.querySelectorAll(".light-tabs button"), function (b) {
      b.setAttribute("aria-selected", String(b.getAttribute("data-tab") === tab));
    });
    $("#list").innerHTML = tab === "done" ? doneRows() : tab === "posted" ? postedRows() : appRows();
  }
  function fromHash() { return { "#done": "done", "#posted": "posted" }[location.hash] || "applied"; }
  Array.prototype.forEach.call(document.querySelectorAll(".light-tabs button"), function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-tab");
      history.replaceState(null, "", "#" + t);
      show(t);
    });
  });
  show(fromHash());
  window.addEventListener("hashchange", function () { show(fromHash()); });
})();

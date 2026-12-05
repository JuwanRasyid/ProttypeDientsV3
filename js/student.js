// Student home: Find work (3a), and the brand-new account version (3b, open with ?new=1).
// All numbers and gigs come from js/data.js.

(function () {
  var D = window.DIENST;
  function $(sel, root) { return (root || document).querySelector(sel); }
  function fill(key, value) {
    var el = $('[data-fill="' + key + '"]');
    if (el) el.textContent = value;
    return el;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---------- who is logged in ----------
  var user = D.loadUser() || { name: "Najwan R.", role: "student" };
  var firstName = (user.name || "there").split(" ")[0];
  var isNew = new URLSearchParams(location.search).get("new") === "1";

  $("#greeting").textContent = isNew
    ? "Welcome to Dienst, " + firstName + "! Start with a small gig to earn your first review."
    : "Hi " + firstName + ", here are gigs picked for you.";

  // ---------- stat cards ----------
  var S = D.studentStats;

  if (isNew) {
    fill("earned", "Rp 0");
    fill("earnedChange", "Your first payout shows here").classList.remove("up");
    $('[data-fill="earnedBars"]').outerHTML = '<div class="empty-line"><strong>No earnings yet</strong>Finish a gig to get paid.</div>';

    fill("rating", "-");
    fill("reviews", "No reviews yet");
    $('[data-fill="ratingBars"]').outerHTML = '<div class="empty-line"><strong>No reviews yet</strong>Start with a small gig to get your first one.</div>';

    fill("gigsDone", "0");
    fill("onTime", "Your first certificate is one gig away").classList.remove("up");
    $('[data-fill="gigsLine"]').outerHTML = '<div class="empty-line"><strong>Tip</strong>Look for gigs tagged "Good first gig".</div>';

    // Welcome card replaces the active gig (3b)
    var card = $("#card-active");
    card.classList.add("welcome-card");
    card.innerHTML =
      '<div class="stat-top"><span>Your profile</span></div>' +
      '<h3>Welcome, ' + esc(firstName) + '!</h3>' +
      '<p class="active-client">Profile <strong>40%</strong> done. Add skills and samples so clients pick you.</p>' +
      '<div class="progress-line"><span style="width:40%"></span></div>' +
      '<div class="active-foot"><span class="muted-light">40% done</span>' +
      '<a href="profile.html" class="btn btn-light btn-small btn-pill">Finish profile</a></div>';
  } else {
    fill("earned", D.rupiahShort(S.earnedThisMonth));
    fill("earnedChange", S.earnedChange);
    var max = Math.max.apply(null, S.earnedByMonth.map(function (b) { return b.v; }));
    $('[data-fill="earnedBars"]').innerHTML = S.earnedByMonth.map(function (b, i) {
      var h = Math.max(8, Math.round(b.v / max * 100));
      var now = i === S.earnedByMonth.length - 1 ? " now" : "";
      return '<div class="bar' + now + '" title="' + b.m + ': ' + D.rupiah(b.v) + '"><i style="height:' + h + '%"></i><span>' + b.m + '</span></div>';
    }).join("");

    fill("rating", S.rating.toFixed(1));
    fill("reviews", "from " + S.reviews + " reviews");
    $('[data-fill="ratingBars"]').innerHTML = S.ratingSplit.map(function (r) {
      var pct = Math.round(r.count / S.reviews * 100);
      return '<div class="rating-row"><span>' + r.stars + ' <span class="star">★</span></span><span class="track"><i style="width:' + pct + '%"></i></span><span>' + r.count + '</span></div>';
    }).join("");

    fill("gigsDone", S.gigsDone);
    fill("onTime", S.onTime);
    $('[data-fill="gigsLine"]').innerHTML = lineChart(S.gigsByMonth);

    var A = D.activeGig;
    fill("activeDue", A.due);
    fill("activeTitle", A.title);
    fill("activeClient", A.client);
    fill("activePrice", D.rupiah(A.price));
    fill("activeProgressText", A.progress + "%");
    $('[data-fill="activeProgress"]').style.width = A.progress + "%";

    // Demo loop: Deliver -> client approves -> review -> certificate
    var stage = D.activeStage();
    var foot = $("#card-active .active-foot");
    if (stage === "delivered") {
      $('[data-fill="activeProgress"]').style.width = "100%";
      foot.innerHTML = '<span class="muted-light">Delivered · waiting for approval</span><a href="my-gigs.html" class="btn btn-light btn-small btn-pill">View</a>';
    } else if (stage === "approved") {
      $('[data-fill="activeProgress"]').style.width = "100%";
      foot.innerHTML = '<span class="muted-light">Approved · paid to you</span><a href="review.html" class="btn btn-light btn-small btn-pill">Review</a>';
    } else if (stage === "reviewed") {
      $('[data-fill="activeProgress"]').style.width = "100%";
      foot.innerHTML = '<span class="muted-light">Done · certificate ready</span><a href="certificate.html?id=DN-0160" class="btn btn-light btn-small btn-pill">Certificate</a>';
    }
  }

  // Small line chart with dots and a soft area under it
  function lineChart(values) {
    var w = 300, h = 110, pad = 14;
    var max = Math.max.apply(null, values);
    var step = (w - pad * 2) / (values.length - 1);
    var pts = values.map(function (v, i) { return [pad + i * step, h - pad - (v / max) * (h - pad * 2.4)]; });
    var line = pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
    var area = "M" + pts[0][0] + "," + h + " L" + line.replace(/ /g, " L") + " L" + pts[pts.length - 1][0] + "," + h + " Z";
    var dots = pts.map(function (p, i) {
      var last = i === pts.length - 1;
      return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (last ? 5 : 3.5) + '" fill="' + (last ? "#1E6FD9" : "#fff") + '" stroke="#1E6FD9" stroke-width="2"/>';
    }).join("");
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="lc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4CA9FD" stop-opacity=".35"/><stop offset="1" stop-color="#4CA9FD" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + area + '" fill="url(#lc)"/>' +
      '<polyline points="' + line + '" fill="none" stroke="#1E6FD9" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
      dots + '</svg>';
  }

  // ---------- gig feed ----------
  var ICONS = {
    Design: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z"/><circle cx="11" cy="11" r="2"/></svg>',
    Video: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3z"/></svg>',
    Slides: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/></svg>',
    Writing: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>',
    Other: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/></svg>'
  };
  var applied = D.store.get("Applied", {});
  D.applications.forEach(function (a) { if (!applied[a.gigId]) applied[a.gigId] = { date: a.applied }; });
  var BOOKMARK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>';

  var saved = loadSaved();
  var state = { tab: "best", selectedId: null };
  var appsLeft = isNew ? S.applicationsPerWeek : D.appsLeft();
  $("#apps-left").innerHTML = "<strong>" + appsLeft + "</strong> of " + S.applicationsPerWeek + " applications left";

  function loadSaved() {
    try { return JSON.parse(localStorage.getItem("dienstSaved") || "[]"); } catch (e) { return []; }
  }
  function storeSaved() {
    try { localStorage.setItem("dienstSaved", JSON.stringify(saved)); } catch (e) { /* ignore */ }
  }
  function dueDay(g) { return parseInt(g.due, 10); }

  function visibleGigs() {
    var q = $("#f-search").value.trim().toLowerCase();
    var cat = $("#f-category").value;
    var budget = $("#f-budget").value;
    var deadline = $("#f-deadline").value;

    var list = D.gigs.filter(function (g) {
      if (state.tab === "saved" && saved.indexOf(g.id) === -1) return false;
      if (cat && g.category !== cat) return false;
      if (budget) {
        var r = budget.split("-").map(Number);
        if (g.price < r[0] || g.price >= r[1]) return false;
      }
      if (deadline && dueDay(g) > Number(deadline)) return false;
      if (q && (g.title + " " + g.client + " " + g.tags.join(" ") + " " + g.category).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });

    list.sort(function (a, b) {
      if (state.tab === "recent") return a.postedOrder - b.postedOrder;
      if (isNew && !!a.firstGig !== !!b.firstGig) return a.firstGig ? -1 : 1; // new students: good first gigs on top
      return b.match - a.match;
    });

    var active = [cat, budget, deadline, q].filter(Boolean).length;
    $("#filter-count").textContent = active;
    return list;
  }

  function chipFor(g) {
    if (applied[g.id] && !isNew) return '<span class="gi-chip">Applied</span>';
    if (g.firstGig) return '<span class="gi-chip peach">Good first gig</span>';
    if (g.newClient) return '<span class="gi-chip">New client</span>';
    return '<span class="gi-chip">' + esc(g.applicants.replace(" applicants", "")) + ' applied</span>';
  }

  function render() {
    var list = visibleGigs();
    $("#saved-count").textContent = saved.length;

    if (!list.some(function (g) { return g.id === state.selectedId; })) {
      state.selectedId = list.length ? list[0].id : null;
    }

    var ul = $("#gig-list");
    if (!list.length) {
      ul.innerHTML = '<li class="empty">' + (state.tab === "saved"
        ? "No saved gigs yet. Tap the bookmark on a gig to save it."
        : "No gigs match these filters. Try clearing one.") + "</li>";
    } else {
      ul.innerHTML = list.map(function (g) {
        var sel = g.id === state.selectedId;
        return '<li><button type="button" class="gig-item' + (sel ? " selected" : "") + '" data-id="' + g.id + '" aria-pressed="' + sel + '">' +
          '<span class="gi-icon">' + (ICONS[g.category] || ICONS.Design) + '</span>' +
          '<span><span class="gi-title">' + esc(g.title) + '</span>' +
          '<span class="gi-sub">Due ' + esc(g.due) + ' ' + chipFor(g) + '</span></span>' +
          '<span class="gi-price">' + D.rupiahShort(g.price) + '</span>' +
          '</button></li>';
      }).join("");
    }

    renderPanel(list.filter(function (g) { return g.id === state.selectedId; })[0]);
  }

  function renderPanel(g) {
    var panel = $("#gig-panel");
    if (!g) {
      panel.innerHTML = '<div class="gp-label">Gig details</div><p class="gp-about">Pick a gig on the left to see the details here.</p>';
      return;
    }
    var isSaved = saved.indexOf(g.id) !== -1;
    var clientLine = g.newClient ? "New client · Payment verified" : "★ " + g.clientRating + " client · Payment verified";
    var chip = g.firstGig ? '<span class="gp-chip peach">Good first gig</span>' : '<span class="gp-chip">' + esc(g.category) + '</span>';

    panel.innerHTML =
      '<div class="gp-head">' +
        '<div><div class="gp-label">Gig details · posted ' + esc(g.posted) + '</div>' +
          '<div class="gp-title"><h3>' + esc(g.title) + '</h3>' + chip + '</div></div>' +
        '<div><div class="gp-label">Client</div>' +
          '<div class="gp-client"><span class="avatar">' + D.initials(g.client) + '</span>' +
          '<div><strong>' + esc(g.client) + '</strong><small>' + esc(g.city) + ' · ' + esc(clientLine) + '</small></div></div></div>' +
      '</div>' +
      '<div class="gp-boxes">' +
        '<div class="gp-box"><strong>' + D.rupiah(g.price) + '</strong><span>Fixed price · you keep 100%</span></div>' +
        '<div class="gp-box"><strong>' + esc(g.due) + '</strong><span>Deadline</span></div>' +
        '<div class="gp-box"><strong class="small">' + esc(g.deliverable) + '</strong><span>Final deliverable</span></div>' +
        '<div class="gp-box match"><strong>' + g.match + '%</strong><span>Match with your skills</span></div>' +
      '</div>' +
      '<p class="gp-about">' + esc(g.about) + '</p>' +
      '<div class="gp-tags">' + g.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + '</div>' +
      '<div class="gp-foot">' +
        '<div class="gp-facts">' +
          '<div><span>Applicants</span><strong>' + esc(g.applicants.replace(" applicants", "")) + '</strong></div>' +
          (applied[g.id] && !isNew
            ? '<div><span>Your application</span><strong>Sent ' + esc(applied[g.id].date) + '</strong></div>'
            : '<div><span>Uses</span><strong>1 of your ' + appsLeft + ' applications</strong></div>') +
        '</div>' +
        '<div class="gp-actions">' +
          '<button type="button" class="round-btn" id="save-btn" aria-pressed="' + isSaved + '" aria-label="' + (isSaved ? "Remove from saved" : "Save gig") + '">' + BOOKMARK + '</button>' +
          '<a class="btn btn-white" href="gig-detail.html?id=' + encodeURIComponent(g.id) + '">' + (applied[g.id] && !isNew ? "View gig" : "View &amp; apply") + ' <span class="arrow">→</span></a>' +
        '</div>' +
      '</div>';

    $("#save-btn").addEventListener("click", function () {
      var i = saved.indexOf(g.id);
      if (i === -1) saved.push(g.id); else saved.splice(i, 1);
      storeSaved();
      render();
    });
  }

  // ---------- events ----------
  $("#gig-list").addEventListener("click", function (e) {
    var btn = e.target.closest(".gig-item");
    if (!btn) return;
    state.selectedId = btn.getAttribute("data-id");
    render();
    if (window.innerWidth <= 980) $("#gig-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  Array.prototype.forEach.call(document.querySelectorAll(".seg-tabs button"), function (tab) {
    tab.addEventListener("click", function () {
      state.tab = tab.getAttribute("data-tab");
      Array.prototype.forEach.call(document.querySelectorAll(".seg-tabs button"), function (t) {
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      render();
    });
  });

  ["#f-category", "#f-budget", "#f-deadline"].forEach(function (id) { $(id).addEventListener("change", render); });
  $("#f-search").addEventListener("input", render);

  render();
})();

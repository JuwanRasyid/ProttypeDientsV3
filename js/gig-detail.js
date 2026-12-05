// 3c. Gig detail + apply. Reads ?id= from the address, shows that gig from js/data.js.
// "Send application" is fake: it is saved in this browser and shows on My gigs.

(function () {
  var D = window.DIENST, esc = D.esc;
  function $(s) { return document.querySelector(s); }

  var id = new URLSearchParams(location.search).get("id");
  var g = D.gig(id) || D.gigs[0];
  var c = D.clients[g.client] || {};
  var me = D.me();

  document.title = g.title + " · Dienst";
  $("#crumb-cat").textContent = g.category;
  $("#title").textContent = g.title;
  $("#meta").textContent = "Posted " + g.posted.replace("h ago", " hours ago") + " · " + g.city + " · " + g.applicants;
  $("#price").textContent = D.rupiah(g.price);
  $("#due").textContent = g.due;
  $("#deliverable").textContent = g.deliverable;
  $("#about").textContent = g.about;
  $("#brief").innerHTML = (g.brief || [g.deliverable]).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("");
  $("#tags").innerHTML = g.tags.map(function (t) { return '<span class="pill">' + esc(t) + "</span>"; }).join("");

  var chips = '<span class="pill grey">' + esc(g.category) + "</span>";
  if (g.firstGig) chips += '<span class="pill peach">Good first gig</span>';
  if (g.newClient) chips += '<span class="pill peach">New client</span>';
  chips += '<span class="pill green">' + g.match + "% match</span>";
  $("#chips").innerHTML = chips;

  // About the client
  $("#client-avatar").textContent = D.initials(g.client);
  $("#client-name").textContent = g.client;
  $("#client-type").textContent = (c.type || "Client") + " · " + g.city;
  $("#client-about").textContent = c.about || "";
  $("#client-facts").innerHTML =
    '<li><span>Payment</span><span class="verified">✓ Verified</span></li>' +
    "<li><span>Rating from students</span><strong>" + (c.rating ? D.stars(c.rating) + " " + c.rating.toFixed(1) : "New client") + "</strong></li>" +
    "<li><span>Reviews</span><strong>" + (c.reviews ? c.reviews + " from students" : "None yet") + "</strong></li>" +
    "<li><span>Gigs posted</span><strong>" + (c.posted || 1) + "</strong></li>" +
    "<li><span>Students hired</span><strong>" + (c.hired || 0) + "</strong></li>" +
    "<li><span>Member since</span><strong>" + (c.since || "Dec 2026") + "</strong></li>";
  var chat = D.chats.filter(function (ch) { return ch.name === g.client; })[0];
  $("#client-msg").href = "messages.html" + (chat ? "?c=" + chat.id : "");

  // Application
  var applied = D.store.get("Applied", {});
  var old = D.applications.filter(function (a) { return a.gigId === g.id; })[0];
  var left = D.appsLeft();
  $("#apps-note").textContent = left > 0
    ? "Uses 1 of your " + left + " applications left this week (10 a week)"
    : "You've used all 10 applications this week. New ones on Monday.";

  function showSent(date, pitch) {
    $("#apply-box").innerHTML =
      '<div class="success">' +
        '<div class="verify-icon done-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></div>' +
        "<h2>Application sent!</h2>" +
        "<p>" + esc(g.client) + " will see it next to your profile. You applied on " + esc(date) + ".</p>" +
        (pitch ? '<p style="margin-top:14px;font-style:italic">"' + esc(pitch) + '"</p>' : "") +
        '<div class="form-foot"><a class="btn btn-primary btn-pill" href="my-gigs.html#applied">See it in My gigs</a>' +
        '<a class="btn btn-outline btn-pill" href="student-home.html">Find more gigs</a></div>' +
      "</div>";
  }

  if (applied[g.id]) {
    showSent(applied[g.id].date, applied[g.id].pitch);
  } else if (old) {
    showSent(old.applied, "");
  } else {
    var pitch = $("#pitch");
    pitch.addEventListener("input", function () {
      $("#pitch-count").textContent = pitch.value.length;
      pitch.classList.remove("invalid");
      $("#pitch-error").textContent = "";
    });

    // Demo helper so the pitch can be shown fast
    $("#fill-pitch").addEventListener("click", function () {
      pitch.value = "Hi " + g.client + "! I'm " + me.first + ", a verified BINUS student. I've done " +
        D.studentStats.gigsDone + " gigs on Dienst (★ " + D.studentStats.rating + ") and I always deliver on time. " +
        "I can send a first draft of your " + g.title.toLowerCase() + " within 3 days.";
      pitch.dispatchEvent(new Event("input"));
    });

    $("#sample").addEventListener("change", function (e) {
      var f = e.target.files[0];
      var box = e.target.closest(".upload");
      box.classList.toggle("has-file", !!f);
      box.querySelector(".upload-name").textContent = f ? f.name : "Optional · image or PDF";
    });

    $("#apply-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var text = pitch.value.trim();
      if (text.length < 20) {
        pitch.classList.add("invalid");
        $("#pitch-error").textContent = "Write at least one or two sentences (20+ characters).";
        pitch.focus();
        return;
      }
      if (D.appsLeft() <= 0) {
        $("#pitch-error").textContent = "No applications left this week.";
        return;
      }
      var today = D.today();
      applied[g.id] = { date: today, pitch: text };
      D.store.set("Applied", applied);
      showSent(today, text);
      D.toast("Application sent to " + g.client);
    });
  }

  // More gigs like this: same category first, then best match
  var similar = D.gigs.filter(function (x) { return x.id !== g.id; })
    .sort(function (a, b) { return (b.category === g.category) - (a.category === g.category) || b.match - a.match; })
    .slice(0, 3);
  $("#similar").innerHTML = similar.map(function (x) {
    return '<a class="row" href="gig-detail.html?id=' + x.id + '">' +
      '<span class="row-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/></svg></span>' +
      '<span><span class="row-title">' + esc(x.title) + '</span><span class="row-sub">' + esc(x.client) + " · due " + esc(x.due) +
      (x.firstGig ? ' <span class="pill peach">Good first gig</span>' : "") + "</span></span>" +
      '<span class="row-end"><span class="row-price">' + D.rupiah(x.price) + "</span></span></a>";
  }).join("");
})();

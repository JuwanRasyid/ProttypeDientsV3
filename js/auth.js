// Sign up, log in and verify pages (2a, 2b, 2c). Everything is fake: no real accounts.

(function () {
  // ---------- small helpers ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function showError(form, key, message) {
    var el = $('.field-error[data-for="' + key + '"]', form);
    if (el) el.textContent = message || "";
    var input = form.querySelector("#" + key) || form.querySelector('[name="' + key + '"]');
    if (input && input.type === "file") input = input.closest(".upload");
    if (input) input.classList.toggle("invalid", !!message);
  }

  // Remember the fake user between pages (so later screens can say "Welcome, Dimas!")
  function saveUser(user) {
    try { localStorage.setItem("dienstUser", JSON.stringify(user)); } catch (e) { /* storage off: ignore */ }
  }
  function loadUser() {
    try { return JSON.parse(localStorage.getItem("dienstUser") || "null"); } catch (e) { return null; }
  }

  var EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var STUDENT_EMAIL_OK = /\.ac\.id$/i;

  // ---------- show / hide password ----------
  $all(".show-pass").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var input = btn.parentNode.querySelector("input");
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  });

  // ---------- tabs: keep the page at the top when switching ----------
  window.addEventListener("hashchange", function () { window.scrollTo(0, 0); });

  // ---------- 2a. Sign up ----------
  var signup = $("#signup-form");
  if (signup) {
    var hint = $("#email-hint");
    var email = $("#su-email");
    var hints = {
      client: ["Any email works for clients.", "you@email.com"],
      student: ["Use your university email ending in .ac.id. We'll send a 6-digit code.", "you@binus.ac.id"],
      graduate: ["Any email. Next you'll upload your ijazah or SKL.", "you@email.com"]
    };

    function currentRole() { return $('input[name="role"]:checked', signup).value; }
    function clientType() { return $('input[name="clientType"]:checked', signup).value; }
    function updateHint() {
      var h = hints[currentRole()];
      hint.textContent = h[0];
      email.placeholder = h[1];
      // "Who are you hiring for?" only shows for Hire students; the name box only for a business or company
      $("#hiring-for").hidden = currentRole() !== "client";
      $("#org-field").hidden = currentRole() !== "client" || clientType() === "personal";
      $("#su-org").placeholder = clientType() === "company" ? "e.g. Nusantara Digital Group" : "e.g. Kopi Senja or HIMA IBM";
    }
    $all('input[name="role"], input[name="clientType"]', signup).forEach(function (r) { r.addEventListener("change", updateHint); });
    updateHint();

    signup.addEventListener("submit", function (e) {
      e.preventDefault();
      var role = currentRole();
      var name = $("#su-name").value.trim();
      var mail = email.value.trim();
      var pass = $("#su-pass").value;
      var ok = true;

      showError(signup, "su-name", name ? "" : "Please enter your full name.");
      if (!name) ok = false;

      var mailMsg = "";
      if (!EMAIL_OK.test(mail)) mailMsg = "Please enter a valid email.";
      else if (role === "student" && !STUDENT_EMAIL_OK.test(mail)) mailMsg = "University students need an email ending in .ac.id.";
      showError(signup, "su-email", mailMsg);
      if (mailMsg) ok = false;

      showError(signup, "su-pass", pass.length >= 8 ? "" : "Use at least 8 characters.");
      if (pass.length < 8) ok = false;

      var terms = $("#su-terms").checked;
      showError(signup, "su-terms", terms ? "" : "Please agree to the Terms to continue.");
      if (!terms) ok = false;

      var type = role === "client" ? clientType() : null;
      var org = $("#su-org").value.trim();
      var needsOrg = role === "client" && type !== "personal";
      showError(signup, "su-org", needsOrg && !org ? "Please enter the name." : "");
      if (needsOrg && !org) ok = false;

      if (!ok) { var first = $(".invalid", signup); if (first) first.focus(); return; }

      var user = { name: name, email: mail, role: role };
      if (role === "client") { user.clientType = type; user.org = needsOrg ? org : ""; }
      saveUser(user);
      var next = { client: "client-home.html?new=1", student: "verify-email.html", graduate: "verify-graduate.html" };
      window.location.href = next[role];
    });
  }

  // ---------- Log in ----------
  // DEMO MODE: any email and any password work (even a typo like "najwan@mail,com"),
  // so the pitch never gets stuck on a login screen. Sign up still has its real checks.
  function nameFromEmail(mail) {
    var first = (mail.split("@")[0] || "").replace(/[^a-zA-Z]+/g, " ").trim();
    if (!first) return "Demo user";
    return first.split(" ").map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }).join(" ");
  }

  var login = $("#login-form");
  if (login) {
    login.addEventListener("submit", function (e) {
      e.preventDefault();
      var mail = $("#li-email").value.trim();
      var as = $('input[name="as"]:checked', login).value;

      // If this email signed up earlier in this browser, use that name; otherwise make one from the email
      var saved = loadUser();
      var hiring = as === "client" || as === "company";
      var user = (saved && mail && saved.email === mail)
        ? saved
        : { name: mail ? nameFromEmail(mail) : (hiring ? "Rina Kusuma" : "Najwan R."), email: mail || "demo@dienst.id" };
      user.role = hiring ? "client" : (user.role === "graduate" ? "graduate" : "student");
      // Demo: "Small business" logs in as Kopi Senja, "Company" as a made-up company
      if (as === "client" && !(user.clientType === "business" && user.org)) { user.clientType = "business"; user.org = "Kopi Senja"; }
      if (as === "company" && !(user.clientType === "company" && user.org)) { user.clientType = "company"; user.org = "Nusantara Digital Group"; }
      user.verified = true;
      saveUser(user);
      try { localStorage.removeItem("dienstClientNew"); } catch (err) { /* ignore */ }  // logging in shows the full demo
      window.location.href = hiring ? "client-home.html" : "student-home.html";
    });
  }

  // ---------- 2b. Verify student email ----------
  var codeForm = $("#code-form");
  if (codeForm) {
    var user = loadUser();
    if (user && user.email) $("#sent-to").textContent = user.email;

    var boxes = $all(".code-boxes input", codeForm);

    // Put digits into the boxes starting at box "start" (works for typing, fast typing and autofill)
    function fillFrom(start, digits) {
      var last = start;
      digits.split("").forEach(function (d, j) {
        if (boxes[start + j]) { boxes[start + j].value = d; boxes[start + j].classList.remove("invalid"); last = start + j; }
      });
      var next = boxes[last + 1] || boxes[last];
      next.focus();
    }

    boxes.forEach(function (box, i) {
      box.addEventListener("input", function () {
        var digits = box.value.replace(/\D/g, "");
        box.value = "";
        if (digits) fillFrom(i, digits.slice(0, 6 - i));
        $("#code-error").textContent = "";
      });
      box.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !box.value && boxes[i - 1]) boxes[i - 1].focus();
      });
      box.addEventListener("paste", function (e) {
        var digits = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 6);
        if (!digits) return;
        e.preventDefault();
        fillFrom(0, digits);
      });
    });

    codeForm.addEventListener("submit", function (e) {
      var code = boxes.map(function (b) { return b.value; }).join("");
      if (code.length !== 6) {
        e.preventDefault();
        $("#code-error").textContent = "Please enter all 6 digits.";
        boxes.forEach(function (b) { b.classList.toggle("invalid", !b.value); });
        return;
      }
      if (user) { user.verified = true; saveUser(user); }
      // the form then goes to student-home.html?new=1 (brand-new student home)
    });

    $("#resend").addEventListener("click", function () {
      $("#resend-note").hidden = false;
      boxes.forEach(function (b) { b.value = ""; });
      boxes[0].focus();
    });
  }

  // ---------- 2c. Verify as a graduate ----------
  var grad = $("#grad-form");
  if (grad) {
    $all(".upload input[type=file]", grad).forEach(function (input) {
      input.addEventListener("change", function () {
        var label = input.closest(".upload");
        var name = input.files[0] ? input.files[0].name : "";
        if (name) {
          label.classList.add("has-file");
          $(".upload-name", label).textContent = name + " · click to change";
          showError(grad, input.name, "");
        }
      });
    });

    grad.addEventListener("submit", function (e) {
      e.preventDefault();
      var ijazah = grad.ijazah.files.length > 0;
      var ktp = grad.ktp.files.length > 0;
      showError(grad, "ijazah", ijazah ? "" : "Please upload your ijazah or SKL.");
      showError(grad, "ktp", ktp ? "" : "Please upload a photo of your KTP.");
      if (!ijazah || !ktp) return;

      var user = loadUser();
      if (user) { user.pendingApproval = true; saveUser(user); }
      $("#grad-form-wrap").hidden = true;
      $("#grad-sent").hidden = false;
    });
  }
})();

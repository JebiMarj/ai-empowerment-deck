(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var root = $("#liveRoot");
  var hostKey = "cnr-live-host";
  var joinLink = document.querySelector('a[href="live-join.html"]');
  if (joinLink && location.search) joinLink.href = "live-join.html" + location.search;

  if (!LiveAPI.configured) {
    root.innerHTML = '<div class="card"><h2>Live mode not configured yet</h2><p class="lede">Add your Supabase URL and anon key to <span class="mono">config.js</span>, then run the SQL migration. The self-paced tracks still work without this.</p><p style="margin-top:14px"><a class="btn" href="index.html">Back to tracks</a></p></div>';
    return;
  }

  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(hostKey) || "null"); } catch (e) {}
  var snap = null;
  var stopWatch = null;
  var lastQuestionId = null;
  var lastAnswerCount = 0;
  var lastScoreSum = 0;
  var primed = false;
  var timerPaint = null;

  function selectedQuestions() {
    var track = $("#pickTrack").value;
    var mode = $("#pickMode").value;
    var pool = [];
    if (mode === "module") pool = QuestionBank.moduleQuestions(track === "mix" ? "a" : track, +$("#pickModule").value);
    else if (track === "mix") pool = QuestionBank.trackQuestions("a").concat(QuestionBank.trackQuestions("b"));
    else pool = QuestionBank.trackQuestions(track);
    var picked = [];
    pool.forEach(function (q) {
      var box = document.querySelector('.qpick[data-id="' + q.id + '"]');
      if (!box || box.checked) picked.push(q);
    });
    return picked;
  }

  function renderSetup() {
    var track = ($("#pickTrack") && $("#pickTrack").value) || "a";
    var mode = ($("#pickMode") && $("#pickMode").value) || "module";
    var mod = ($("#pickModule") && $("#pickModule").value) || "1";
    var pool = mode === "module"
      ? QuestionBank.moduleQuestions(track === "mix" ? "a" : track, +mod)
      : (track === "mix" ? QuestionBank.trackQuestions("a").concat(QuestionBank.trackQuestions("b")) : QuestionBank.trackQuestions(track));
    root.innerHTML = '<div class="eyebrow"><b>Host</b> Live session</div><h2>Create a <em>live session</em></h2>' +
      '<p class="lede">Pick a track and a module, or mix questions. Trainees join with a short code. You push one question at a time.</p>' +
      (LiveAPI.mock ? '<div class="reminder">Mock mode is on for local testing. It does not use Supabase.</div>' : "") +
      '<div class="card stack"><div class="grid3">' +
      '<label class="fld">Track<select id="pickTrack"><option value="a">Track A · ChatGPT &amp; Claude</option><option value="b">Track B · Grok, ChatGPT &amp; Claude</option><option value="mix">Mix both tracks</option></select></label>' +
      '<label class="fld">Question set<select id="pickMode"><option value="module">One module</option><option value="all">Whole track</option></select></label>' +
      '<label class="fld">Module<select id="pickModule"></select></label></div>' +
      '<div class="qbank" id="qbank"></div>' +
      '<button class="btn primary" id="createBtn">Create session</button><p class="muted" id="hostErr"></p></div>';
    $("#pickTrack").value = track; $("#pickMode").value = mode;
    var mods = $("#pickModule");
    for (var i = 1; i <= 10; i++) mods.innerHTML += '<option value="' + i + '">Module ' + i + "</option>";
    mods.value = mod;
    mods.disabled = mode !== "module";
    $("#qbank").innerHTML = pool.map(function (q) {
      return '<label class="qpickrow"><input class="qpick" type="checkbox" data-id="' + esc(q.id) + '" checked> <span><b>' + esc(q.id) + "</b> · " + esc(q.type) + " · " + q.points + " pts<br>" + esc(q.prompt) + "</span></label>";
    }).join("");
    $("#pickTrack").onchange = renderSetup;
    $("#pickMode").onchange = renderSetup;
    $("#pickModule").onchange = renderSetup;
    $("#createBtn").onclick = function () {
      var picked = selectedQuestions();
      if (!picked.length) { $("#hostErr").textContent = "Pick at least one question."; return; }
      var useTrack = $("#pickTrack").value;
      var moduleId = $("#pickMode").value === "module" ? +$("#pickModule").value : null;
      LiveAPI.api.createSession(useTrack, moduleId, picked).then(function (res) {
        saved = { session_id: res.session_id, host_token: res.host_token, join_code: res.join_code };
        localStorage.setItem(hostKey, JSON.stringify(saved));
        startWatch();
      }).catch(function (err) { $("#hostErr").textContent = err.message; });
    };
  }

  function joinUrl() {
    var url = new URL("live-join.html", location.href);
    url.searchParams.set("code", saved.join_code);
    if (LiveAPI.mock) url.searchParams.set("mock", "1");
    return url.toString();
  }

  function currentQuestion() {
    if (!snap) return null;
    return snap.questions.filter(function (q) { return q.id === snap.session.current_question_id; })[0] || null;
  }
  function currentAnswers() {
    var q = currentQuestion();
    if (!q) return [];
    return snap.answers.filter(function (a) { return a.question_id === q.id; });
  }

  function bars(q, answers) {
    if (!q.options) return "";
    var counts = q.options.map(function () { return 0; });
    answers.forEach(function (a) { if (a.answer_index != null) counts[a.answer_index]++; });
    var max = Math.max.apply(null, counts.concat([1]));
    return '<div class="bars">' + q.options.map(function (opt, i) {
      var reveal = snap.session.reveal_answer && q.correct === i;
      return '<div class="barrow"><div class="row between"><span>' + esc(opt) + (reveal ? " ✓" : "") + '</span><b>' + counts[i] + '</b></div><div class="bartrack"><i style="width:' + (counts[i] / max * 100) + '%"></i></div></div>';
    }).join("") + "</div>";
  }

  function renderHost() {
    if (!snap) return;
    var q = currentQuestion();
    var answers = currentAnswers();
    var html = '<div class="row between"><div><div class="eyebrow"><b>Host</b> Live session</div><h2>Join code <em>' + esc(snap.session.join_code) + "</em></h2></div>" +
      '<button class="btn" id="newSession">New session</button></div>';
    html += '<div class="livegrid"><div class="card stack"><h3>Share with trainees</h3><div class="joincode">' + esc(snap.session.join_code) + '</div><canvas id="qr" width="180" height="180"></canvas><p class="muted">' + esc(joinUrl()) + '</p><p class="muted">' + snap.participants.length + " joined · " + esc(snap.session.status) + (snap.session.locked ? " · locked" : "") + "</p></div>";
    html += '<div class="card stack"><h3>Who joined</h3><div class="namelist">' + (snap.participants.map(function (p) { return '<span class="pill">' + esc(p.display_name) + "</span>"; }).join("") || '<span class="muted">Waiting for trainees…</span>') + "</div>";
    html += '<h3>Leaderboard</h3><ol class="leaders">' + snap.participants.map(function (p) { return "<li><span>" + esc(p.display_name) + "</span><b>" + p.score + "</b></li>"; }).join("") + "</ol></div></div>";
    html += '<div class="card stack"><div class="row between"><h3>' + (q ? "Question " + q.position + " · " + esc(q.type) : "Lobby") + '</h3><span class="muted">' + answers.length + " / " + snap.participants.length + " answered</span></div>";
    if (!q) html += '<p class="muted">Push the first question when the room is ready.</p>';
    else {
      if (window.Reach) {
        if (lastQuestionId !== q.id) { Reach.resetCountdown("host", q.time || 30); lastQuestionId = q.id; lastAnswerCount = 0; }
        html += '<div id="hostTimer">' + Reach.timerHtml(Reach.countdown("host", q.time || 30), q.time || 30) + "</div>";
      }
      html += "<h3>" + esc(q.prompt) + "</h3>";
      if (q.options) html += bars(q, answers);
      if (q.type === "open" || q.type === "poll") {
        html += '<div class="feed"><h3>Live answers</h3>' + (answers.map(function (a) {
          var text = a.answer_text || (q.options && a.answer_index != null ? q.options[a.answer_index] : "");
          return '<div class="feeditem"><b>' + esc(a.display_name) + "</b><p>" + esc(text) + "</p></div>";
        }).join("") || '<p class="muted">No answers yet.</p>') + "</div>";
      }
      if (snap.session.reveal_answer) {
        html += '<div class="banner"><div><b>Reveal:</b> ' + esc(q.explain || "") + (q.model ? "<pre class=\"prompt\" style=\"margin-top:8px\">" + esc(q.model) + "</pre>" : "") + "</div></div>";
      }
    }
    html += '<div class="row">' +
      '<button class="btn primary" id="pushBtn">' + (q ? "Push next" : "Push first question") + "</button>" +
      '<button class="btn" id="lockBtn">' + (snap.session.locked ? "Unlock" : "Lock") + "</button>" +
      '<button class="btn" id="revealBtn">Reveal answer</button>' +
      '<button class="btn" id="exportBtn">Export CSV</button>' +
      '<button class="btn" id="endBtn">End session</button></div></div>';
    html += '<div class="card"><h3>Question queue</h3><div class="stack" style="margin-top:10px">' + snap.questions.map(function (item) {
      return '<button class="btn qjump" data-id="' + item.id + '"' + (item.status === "active" ? " disabled" : "") + ">" + item.position + ". " + esc(item.status) + " · " + esc(item.prompt) + "</button>";
    }).join("") + "</div></div>";
    root.innerHTML = html;
    drawQr();
    if (window.Reach && q) {
      if (timerPaint) clearInterval(timerPaint);
      timerPaint = setInterval(function () {
        var box = $("#hostTimer");
        if (!box) return;
        box.innerHTML = Reach.timerHtml(Reach.countdown("host", q.time || 30), q.time || 30);
      }, 250);
      var scoreSum = snap.participants.reduce(function (n, p) { return n + (p.score || 0); }, 0);
      if (primed && (answers.length > lastAnswerCount || scoreSum > lastScoreSum)) Reach.burst();
      primed = true;
      lastAnswerCount = answers.length;
      lastScoreSum = scoreSum;
    }
    $("#newSession").onclick = function () { localStorage.removeItem(hostKey); saved = null; if (stopWatch) stopWatch(); renderSetup(); };
    $("#pushBtn").onclick = function () {
      var next = snap.questions.filter(function (item) { return item.status === "queued"; })[0];
      var action = q ? LiveAPI.api.control(saved.session_id, saved.host_token, "next") : (next ? LiveAPI.api.push(saved.session_id, saved.host_token, next.id) : Promise.resolve());
      action.then(function (data) { snap = data; renderHost(); }).catch(alertErr);
    };
    $("#lockBtn").onclick = function () { LiveAPI.api.control(saved.session_id, saved.host_token, snap.session.locked ? "unlock" : "lock").then(function (data) { snap = data; renderHost(); }).catch(alertErr); };
    $("#revealBtn").onclick = function () { LiveAPI.api.control(saved.session_id, saved.host_token, "reveal").then(function (data) { snap = data; renderHost(); }).catch(alertErr); };
    $("#endBtn").onclick = function () { LiveAPI.api.control(saved.session_id, saved.host_token, "end").then(function (data) { snap = data; renderHost(); }).catch(alertErr); };
    $("#exportBtn").onclick = exportCsv;
    document.querySelectorAll(".qjump").forEach(function (b) {
      b.onclick = function () { LiveAPI.api.push(saved.session_id, saved.host_token, b.getAttribute("data-id")).then(function (data) { snap = data; renderHost(); }).catch(alertErr); };
    });
  }

  function alertErr(err) { alert(err.message || String(err)); }

  function drawQr() {
    var canvas = $("#qr");
    if (!canvas || typeof qrcode !== "function") return;
    var qr = qrcode(0, "M");
    qr.addData(joinUrl());
    qr.make();
    var ctx = canvas.getContext("2d");
    var n = qr.getModuleCount();
    var size = 180, cell = size / n;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#04121a";
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.fillRect(c * cell, r * cell, cell + 0.4, cell + 0.4);
      }
    }
  }

  function exportCsv() {
    var rows = [["display_name", "score", "question", "type", "answer", "correct", "points"]];
    snap.participants.forEach(function (p) {
      var mine = snap.answers.filter(function (a) { return a.participant_id === p.id; });
      if (!mine.length) rows.push([p.display_name, p.score, "", "", "", "", ""]);
      mine.forEach(function (a) {
        var q = snap.questions.filter(function (item) { return item.id === a.question_id; })[0] || {};
        var ans = a.answer_text || (q.options && a.answer_index != null ? q.options[a.answer_index] : "");
        rows.push([p.display_name, p.score, q.prompt || "", q.type || "", ans, a.is_correct == null ? "" : a.is_correct, a.points]);
      });
    });
    var csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(","); }).join("\n");
    var blob = new Blob([csv], { type: "text/csv" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "live-session-" + snap.session.join_code + ".csv";
    a.click();
  }

  function refresh() {
    if (!saved) return;
    LiveAPI.api.hostSnapshot(saved.session_id, saved.host_token).then(function (data) { snap = data; renderHost(); }).catch(function () {});
  }
  function startWatch() {
    if (stopWatch) stopWatch();
    refresh();
    stopWatch = LiveAPI.api.watch(saved.session_id, refresh);
  }

  if (saved && saved.session_id) startWatch();
  else renderSetup();
})();

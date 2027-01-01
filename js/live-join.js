(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var root = $("#liveRoot");
  var key = "cnr-live-player";

  if (!LiveAPI.configured) {
    root.innerHTML = '<div class="card"><h2>Live mode not configured yet</h2><p class="lede">This live session page needs Supabase setup. You can still use the self-paced tracks.</p><p style="margin-top:14px"><a class="btn" href="index.html">Back to tracks</a></p></div>';
    return;
  }

  var params = new URLSearchParams(location.search);
  var player = null;
  try { player = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) {}
  if (params.get("code") && (!player || player.join_code !== params.get("code").toUpperCase())) player = null;
  var state = null;
  var stopWatch = null;
  var chosen = null;
  var lastQuestionId = null;
  var lastScore = null;
  var timerPaint = null;

  function renderJoin() {
    root.innerHTML = '<div class="joinwrap"><div class="eyebrow"><b>Join</b> Live session</div><h2>Enter the <em>join code</em></h2>' +
      '<p class="lede">Use the code on the trainer\'s screen. Pick a display name your trainer will recognize.</p>' +
      '<div class="card stack"><label class="fld">Join code<input id="joinCode" type="text" maxlength="6" value="' + esc(params.get("code") || "") + '" autocomplete="off"></label>' +
      '<label class="fld">Display name<input id="joinName" type="text" maxlength="40" placeholder="Your name"></label>' +
      '<button class="btn primary" id="joinBtn">Join session</button><p class="muted" id="joinErr"></p></div></div>';
    $("#joinBtn").onclick = function () {
      var code = ($("#joinCode").value || "").trim().toUpperCase();
      var name = ($("#joinName").value || "").trim();
      LiveAPI.api.join(code, name).then(function (res) {
        player = { session_id: res.session_id, participant_token: res.participant_token, display_name: res.display_name, join_code: code };
        localStorage.setItem(key, JSON.stringify(player));
        startWatch();
      }).catch(function (err) { $("#joinErr").textContent = err.message; });
    };
  }

  function renderPlay() {
    if (!state) return;
    var q = state.question;
    var html = '<div class="joinwrap"><div class="row between"><div class="eyebrow"><b>' + esc(player.display_name) + "</b> " + esc(player.join_code) + '</div><span class="pill">Score ' + (state.score || 0) + "</span></div>";
    if (state.status === "ended") {
      html += '<div class="card"><h2>Session ended</h2><p class="lede">Your score: ' + (state.score || 0) + "</p></div></div>";
      root.innerHTML = html; return;
    }
    if (!q) {
      html += '<div class="card"><h2>You\'re in</h2><p class="lede">Wait for the trainer to push the first question. ' + state.participant_count + " joined.</p></div></div>";
      root.innerHTML = html; return;
    }
    if (window.Reach) {
      if (lastQuestionId !== q.id) { Reach.resetCountdown("join", q.time || 30); lastQuestionId = q.id; }
      html += '<div id="joinTimer">' + Reach.timerHtml(Reach.countdown("join", q.time || 30), q.time || 30) + "</div>";
    }
    html += '<div class="card stack"><div class="tag" style="color:var(--cyan)">' + esc(q.type) + " · " + q.points + " pts</div><h2>" + esc(q.prompt) + "</h2>";
    if (state.my_answer) {
      html += '<div class="status ok">Answer submitted' + (state.my_answer.points ? " · +" + state.my_answer.points + " pts" : "") + "</div>";
    } else if (state.locked) {
      html += '<div class="status">Answers are locked</div>';
    } else if (q.type === "open") {
      html += '<label class="fld">Your prompt or answer<textarea id="openAns" placeholder="Write your answer"></textarea></label><button class="btn primary" id="sendOpen">Submit</button>';
    } else {
      html += (q.options || []).map(function (opt, i) {
        return '<button class="opt liveopt' + (chosen === i ? " pick" : "") + '" data-i="' + i + '">' + esc(opt) + "</button>";
      }).join("") + '<button class="btn primary" id="sendChoice">Submit answer</button>';
    }
    if (state.reveal_answer) {
      html += '<div class="banner"><div><b>Reveal</b><p>' + esc(q.explain || "") + "</p>";
      if (q.correct != null && q.options) html += "<p>Correct answer: " + esc(q.options[q.correct]) + "</p>";
      if (q.model) html += '<pre class="prompt">' + esc(q.model) + "</pre>";
      if (q.checklist) html += "<ul class=\"list\">" + q.checklist.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>";
      html += "</div></div>";
    }
    html += '<p class="muted" id="playErr"></p></div></div>';
    root.innerHTML = html;
    if (window.Reach) {
      if (timerPaint) clearInterval(timerPaint);
      timerPaint = setInterval(function () {
        var box = $("#joinTimer");
        if (!box) return;
        box.innerHTML = Reach.timerHtml(Reach.countdown("join", q.time || 30), q.time || 30);
      }, 250);
      var score = state.score || 0;
      if (lastScore != null && score > lastScore) Reach.burst();
      lastScore = score;
    }
    document.querySelectorAll(".liveopt").forEach(function (b) {
      b.onclick = function () { chosen = +b.getAttribute("data-i"); renderPlay(); };
    });
    var sendChoice = $("#sendChoice");
    if (sendChoice) sendChoice.onclick = function () {
      if (chosen == null) { $("#playErr").textContent = "Choose an answer first."; return; }
      LiveAPI.api.submit(player.session_id, player.participant_token, chosen, null).then(refresh).catch(function (err) { $("#playErr").textContent = err.message; });
    };
    var sendOpen = $("#sendOpen");
    if (sendOpen) sendOpen.onclick = function () {
      LiveAPI.api.submit(player.session_id, player.participant_token, null, $("#openAns").value).then(refresh).catch(function (err) { $("#playErr").textContent = err.message; });
    };
  }

  function refresh() {
    if (!player) return;
    LiveAPI.api.publicState(player.join_code, player.participant_token).then(function (data) {
      var prev = state && state.question && state.question.id;
      state = data;
      if (!prev || !data.question || prev !== data.question.id) chosen = null;
      renderPlay();
    }).catch(function (err) {
      root.innerHTML = '<div class="card"><h2>Could not load session</h2><p class="muted">' + esc(err.message) + '</p><button class="btn" id="rejoin">Join again</button></div>';
      $("#rejoin").onclick = function () { localStorage.removeItem(key); player = null; renderJoin(); };
    });
  }
  function startWatch() {
    if (stopWatch) stopWatch();
    refresh();
    stopWatch = LiveAPI.api.watch(player.session_id, refresh);
  }

  if (player && player.join_code) startWatch();
  else renderJoin();
})();

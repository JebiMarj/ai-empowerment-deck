(function (global) {
  "use strict";

  var cfg = global.LIVE_CONFIG || {};
  var mock = /(?:\?|&)mock=1(?:&|$)/.test(location.search) || cfg.MOCK === true;
  var configured = mock || (
    typeof cfg.SUPABASE_URL === "string" &&
    /^(https:\/\/[^\s]+|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)\/?$/.test(cfg.SUPABASE_URL) &&
    typeof cfg.SUPABASE_ANON_KEY === "string" &&
    cfg.SUPABASE_ANON_KEY.length > 20 &&
    cfg.SUPABASE_ANON_KEY.indexOf("YOUR_") !== 0
  );

  function uid() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      return (c === "x" ? r : (r & 3 | 8)).toString(16);
    });
  }
  function code() {
    var alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", out = "";
    for (var i = 0; i < 6; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)];
    return out;
  }

  var mockStoreKey = "cnr-live-mock";
  function mockLoad() {
    try { return JSON.parse(localStorage.getItem(mockStoreKey) || "{}"); } catch (e) { return {}; }
  }
  function mockSave(db) { localStorage.setItem(mockStoreKey, JSON.stringify(db)); }
  function mockSession(db, id) { return db[id]; }

  var mockApi = {
    createSession: function (track, moduleId, questions) {
      var db = mockLoad();
      var id = uid(), join = code(), token = uid();
      db[id] = {
        session: { id: id, join_code: join, status: "lobby", locked: false, reveal_answer: false, track: track, module_id: moduleId, current_question_id: null, expires_at: new Date(Date.now() + 86400000).toISOString() },
        host_token: token,
        participants: [],
        questions: questions.map(function (q, i) {
          return { id: uid(), bank_id: q.id, position: i + 1, type: q.type, prompt: q.prompt, options: q.options, correct: q.correct, explain: q.explain, model: q.model, checklist: q.checklist, time: q.time, points: q.points, status: "queued", pushed_at: null };
        }),
        answers: [],
        tokens: {}
      };
      mockSave(db);
      return Promise.resolve({ session_id: id, join_code: join, host_token: token });
    },
    join: function (joinCode, name) {
      var db = mockLoad(), found = null;
      Object.keys(db).forEach(function (id) { if (db[id].session.join_code === joinCode.toUpperCase()) found = db[id]; });
      if (!found || found.session.status === "ended") return Promise.reject(new Error("Session not found or expired"));
      if (found.participants.some(function (p) { return p.display_name.toLowerCase() === name.toLowerCase(); })) return Promise.reject(new Error("That display name is already in this session"));
      var pid = uid(), token = uid();
      found.participants.push({ id: pid, display_name: name, score: 0 });
      found.tokens[token] = pid;
      mockSave(db);
      return Promise.resolve({ session_id: found.session.id, participant_id: pid, participant_token: token, display_name: name, join_code: found.session.join_code });
    },
    hostSnapshot: function (sessionId, token) {
      var row = mockSession(mockLoad(), sessionId);
      if (!row || row.host_token !== token) return Promise.reject(new Error("Host token rejected"));
      return Promise.resolve({ session: row.session, participants: row.participants.slice().sort(function (a, b) { return b.score - a.score; }), questions: row.questions, answers: row.answers });
    },
    push: function (sessionId, token, questionId) {
      var db = mockLoad(), row = db[sessionId];
      if (!row || row.host_token !== token) return Promise.reject(new Error("Host token rejected"));
      row.questions.forEach(function (q) { if (q.status === "active") q.status = "closed"; if (q.id === questionId) { q.status = "active"; q.pushed_at = new Date().toISOString(); } });
      row.session.status = "live"; row.session.locked = false; row.session.reveal_answer = false; row.session.current_question_id = questionId;
      mockSave(db);
      return mockApi.hostSnapshot(sessionId, token);
    },
    control: function (sessionId, token, action) {
      var db = mockLoad(), row = db[sessionId];
      if (!row || row.host_token !== token) return Promise.reject(new Error("Host token rejected"));
      if (action === "lock") row.session.locked = true;
      if (action === "unlock") row.session.locked = false;
      if (action === "reveal") { row.session.reveal_answer = true; row.session.locked = true; }
      if (action === "end") { row.session.status = "ended"; row.session.locked = true; }
      if (action === "next") {
        var next = row.questions.filter(function (q) { return q.status === "queued"; })[0];
        mockSave(db);
        if (!next) { row.session.status = "ended"; row.session.locked = true; mockSave(db); return mockApi.hostSnapshot(sessionId, token); }
        return mockApi.push(sessionId, token, next.id);
      }
      mockSave(db);
      return mockApi.hostSnapshot(sessionId, token);
    },
    publicState: function (joinCode, participantToken) {
      var db = mockLoad(), row = null;
      Object.keys(db).forEach(function (id) { if (db[id].session.join_code === String(joinCode).toUpperCase()) row = db[id]; });
      if (!row) return Promise.reject(new Error("Session not found or expired"));
      var q = row.questions.filter(function (item) { return item.id === row.session.current_question_id; })[0] || null;
      var pid = participantToken && row.tokens[participantToken];
      var mine = q && pid ? row.answers.filter(function (a) { return a.question_id === q.id && a.participant_id === pid; })[0] : null;
      var person = pid ? row.participants.filter(function (p) { return p.id === pid; })[0] : null;
      return Promise.resolve({
        session_id: row.session.id,
        join_code: row.session.join_code,
        status: row.session.status,
        locked: row.session.locked,
        reveal_answer: row.session.reveal_answer,
        participant_count: row.participants.length,
        score: person ? person.score : null,
        question: q ? {
          id: q.id, type: q.type, prompt: q.prompt, options: q.options, time: q.time, points: q.points, position: q.position,
          correct: row.session.reveal_answer ? q.correct : null,
          explain: row.session.reveal_answer ? q.explain : null,
          model: row.session.reveal_answer ? q.model : null,
          checklist: row.session.reveal_answer ? q.checklist : null
        } : null,
        my_answer: mine ? { answer_index: mine.answer_index, answer_text: mine.answer_text, points: mine.points, is_correct: row.session.reveal_answer ? mine.is_correct : null } : null
      });
    },
    submit: function (sessionId, token, answerIndex, answerText) {
      var db = mockLoad(), row = db[sessionId];
      if (!row) return Promise.reject(new Error("Session not found"));
      var pid = row.tokens[token];
      if (!pid) return Promise.reject(new Error("Join the session first"));
      if (row.session.status !== "live" || row.session.locked) return Promise.reject(new Error("Answers are locked"));
      var q = row.questions.filter(function (item) { return item.id === row.session.current_question_id; })[0];
      if (!q) return Promise.reject(new Error("No active question"));
      if (row.answers.some(function (a) { return a.question_id === q.id && a.participant_id === pid; })) return Promise.reject(new Error("Already answered"));
      var correct = null, earned = 0;
      if (q.type === "mcq" || q.type === "tf" || q.type === "scenario") {
        correct = answerIndex === q.correct;
        if (correct) earned = q.points + Math.round(q.points * 0.25);
      } else earned = q.points;
      var person = row.participants.filter(function (p) { return p.id === pid; })[0];
      person.score += earned;
      row.answers.push({ id: uid(), question_id: q.id, participant_id: pid, display_name: person.display_name, answer_index: answerIndex, answer_text: answerText || null, is_correct: correct, points: earned, answered_at: new Date().toISOString() });
      mockSave(db);
      return Promise.resolve({ points: earned, score: person.score });
    },
    watch: function (sessionId, onChange) {
      var timer = setInterval(onChange, 800);
      window.addEventListener("storage", onChange);
      return function () { clearInterval(timer); window.removeEventListener("storage", onChange); };
    }
  };

  var sb = null;
  function client() {
    if (sb) return sb;
    if (!global.supabase || !global.supabase.createClient) throw new Error("Supabase library did not load");
    sb = global.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    return sb;
  }
  function rpc(name, args) {
    return client().rpc(name, args).then(function (res) {
      if (res.error) throw new Error(res.error.message || "Request failed");
      return res.data;
    });
  }

  var remoteApi = {
    createSession: function (track, moduleId, questions) { return rpc("live_create_session", { p_track: track, p_module: moduleId, p_questions: questions }); },
    join: function (joinCode, name) { return rpc("live_join", { p_code: joinCode, p_name: name }); },
    hostSnapshot: function (sessionId, token) { return rpc("live_host_snapshot", { p_session: sessionId, p_token: token }); },
    push: function (sessionId, token, questionId) { return rpc("live_host_push", { p_session: sessionId, p_token: token, p_question: questionId }); },
    control: function (sessionId, token, action) { return rpc("live_host_control", { p_session: sessionId, p_token: token, p_action: action }); },
    publicState: function (joinCode, participantToken) { return rpc("live_public_state", { p_code: joinCode, p_participant_token: participantToken || null }); },
    submit: function (sessionId, token, answerIndex, answerText) { return rpc("live_submit", { p_session: sessionId, p_token: token, p_answer_index: answerIndex, p_answer_text: answerText || null }); },
    watch: function (sessionId, onChange) {
      var channel = client().channel("live-" + sessionId)
        .on("postgres_changes", { event: "*", schema: "public", table: "live_sessions", filter: "id=eq." + sessionId }, onChange)
        .on("postgres_changes", { event: "*", schema: "public", table: "live_participants", filter: "session_id=eq." + sessionId }, onChange)
        .on("postgres_changes", { event: "*", schema: "public", table: "live_questions", filter: "session_id=eq." + sessionId }, onChange)
        .subscribe();
      var timer = setInterval(onChange, 1500);
      return function () { clearInterval(timer); client().removeChannel(channel); };
    }
  };

  global.LiveAPI = {
    mock: mock,
    configured: configured,
    api: mock ? mockApi : remoteApi
  };
})(window);

(function (global) {
  "use strict";

  var STORE = "cnr-ai-empowerment-2";

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function phs(s) {
    return esc(s).replace(/\[[^\]]+\]/g, function (m) { return '<span class="ph">' + m + "</span>"; });
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function save(data) {
    try { localStorage.setItem(STORE, JSON.stringify(data)); } catch (e) {}
  }
  function trackState(track) {
    var data = load();
    if (!data[track]) data[track] = { modules: {}, quizzes: {}, name: "", certDate: "" };
    if (!data[track].modules) data[track].modules = {};
    if (!data[track].quizzes) data[track].quizzes = {};
    return data;
  }
  function persistTrack(track, patch) {
    var data = trackState(track);
    Object.keys(patch).forEach(function (k) { data[track][k] = patch[k]; });
    save(data);
    return data[track];
  }
  function moduleDone(track, id) {
    return !!(load()[track] && load()[track].modules && load()[track].modules[id]);
  }
  function markModule(track, id) {
    var data = trackState(track);
    data[track].modules[id] = true;
    save(data);
  }
  function completedCount(track, total) {
    var mods = (load()[track] && load()[track].modules) || {};
    var n = 0;
    for (var i = 1; i <= total; i++) if (mods[i] || mods[String(i)]) n++;
    return n;
  }

  function toast(msg) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg || "Copied!";
    t.classList.add("show");
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.classList.remove("show"); }, 1400);
  }

  function fallbackCopy(txt) {
    var ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  function copyText(txt, btn) {
    var done = function () {
      if (btn) {
        var o = btn.dataset.label || btn.innerHTML;
        btn.dataset.label = o;
        btn.classList.add("done");
        btn.innerHTML = "✓ Copied!";
        clearTimeout(btn._t);
        btn._t = setTimeout(function () { btn.classList.remove("done"); btn.innerHTML = o; }, 1600);
      }
      toast("Copied!");
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(txt); done(); });
    } else {
      fallbackCopy(txt);
      done();
    }
  }

  function promptFromButton(btn) {
    var host = btn.closest("[data-copy-host]") || btn.closest(".card") || btn.parentElement;
    var pre = host && $(".prompt", host);
    return pre ? pre.innerText.trim() : "";
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".copy");
    if (!b) return;
    var txt = b.getAttribute("data-copy") || promptFromButton(b);
    if (!txt) return;
    copyText(txt, b);
  });

  function toolUrl(tool, prompt) {
    var q = encodeURIComponent(prompt || "");
    if (tool === "gpt") return "https://chatgpt.com/?q=" + q;
    if (tool === "cl") return "https://claude.ai/new?q=" + q;
    if (tool === "gk") return "https://grok.com/?q=" + q;
    return "#";
  }

  function openLinks(prompt, tools) {
    tools = tools || ["gpt", "cl"];
    var labels = { gpt: "Open in ChatGPT", cl: "Open in Claude", gk: "Open in Grok" };
    return tools.map(function (t) {
      return '<a class="openlink ' + t + '" target="_blank" rel="noopener noreferrer" href="' + toolUrl(t, prompt) + '">' + labels[t] + "</a>";
    }).join("");
  }

  function scorePrompt(text) {
    var t = (text || "").trim();
    var lower = t.toLowerCase();
    var parts = [
      {
        id: "role",
        label: "Role",
        ok: /\b(you are|you're|act as|as a|as the|role:)\b/i.test(t) || /\b(assistant|coordinator|dispatcher|writer|reviewer|manager)\b/i.test(t),
        tip: "Start with who the AI should be, such as “You are the friendly office assistant for BrightPath Cleaning.”"
      },
      {
        id: "context",
        label: "Context",
        ok: t.length > 80 && (/\b(customer|client|home|office|quote|clean|schedule|invoice|review|job)\b/i.test(t) || /\[[^\]]+\]/.test(t)),
        tip: "Add the facts: who, what service, what already happened, and any placeholders like [PRICE] or [DATE]."
      },
      {
        id: "task",
        label: "Task",
        ok: /\b(write|draft|create|summarize|list|rewrite|reply|organize|compare|turn|build|explain|flag)\b/i.test(t),
        tip: "Say exactly what to produce: write an email, draft an SMS, list action items, or rewrite this reply."
      },
      {
        id: "format",
        label: "Format",
        ok: /\b(words|characters|bullet|subject|sms|email|table|checklist|tone|us-english|under \d+|sentences?)\b/i.test(t),
        tip: "Name the channel and shape: email with subject line, SMS under 250 characters, bullets, or a table."
      },
      {
        id: "constraints",
        label: "Constraints",
        ok: /\b(do not|don't|never|only|no |placeholder|verify|approved|without)\b/i.test(lower) || /\[[^\]]+\]/.test(t),
        tip: "Add limits: no invented discounts, use placeholders for private details, and do not promise refunds."
      }
    ];
    var hits = parts.filter(function (p) { return p.ok; }).length;
    return { score: hits * 20, parts: parts, empty: !t };
  }

  function renderChecker(result) {
    if (result.empty) {
      return '<p class="muted">Paste or type a prompt to score it against the 5-part checklist.</p>';
    }
    var html = '<div class="row between"><strong>Prompt score: ' + result.score + " / 100</strong><span class=\"muted\">Rule-based check · no AI</span></div>";
    html += '<div class="scorebar" style="margin:10px 0 14px"><i style="width:' + result.score + '%"></i></div>';
    html += result.parts.map(function (p) {
      return '<div class="check-item ' + (p.ok ? "ok" : "miss") + '"><span>' + (p.ok ? "✓" : "○") + "</span><div><b>" + p.label + (p.ok ? " found" : " needs work") + "</b><span class=\"muted\">" + (p.ok ? "This part is present." : p.tip) + "</span></div></div>";
    }).join("");
    return html;
  }

  var certLogo = new Image();
  certLogo.src = "assets/create-reach-logo-header.webp";

  function drawCertificate(canvas, opts) {
    var ctx = canvas.getContext("2d");
    var w = canvas.width, h = canvas.height;
    ctx.fillStyle = "#FBF8F2";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#E4396E";
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, w - 48, h - 48);
    ctx.strokeStyle = "#F7931E";
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, w - 84, h - 84);
    if (certLogo.complete && certLogo.naturalWidth) {
      var lw = 280, lh = lw * (certLogo.naturalHeight / certLogo.naturalWidth);
      ctx.drawImage(certLogo, (w - lw) / 2, 70, lw, lh);
    }
    ctx.fillStyle = "#68648C";
    ctx.font = "600 22px Roboto, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("CREATE & REACH  ·  VA TRAINING", w / 2, 210);
    ctx.fillStyle = "#20252B";
    ctx.font = "700 54px Roboto, sans-serif";
    ctx.fillText("Certificate of Completion", w / 2, 280);
    ctx.fillStyle = "#55585C";
    ctx.font = "400 22px Roboto, sans-serif";
    ctx.fillText("This certifies that", w / 2, 350);
    ctx.fillStyle = "#E4396E";
    ctx.font = "700 42px Roboto, sans-serif";
    ctx.fillText(opts.name || "Learner", w / 2, 415);
    ctx.fillStyle = "#55585C";
    ctx.font = "400 22px Roboto, sans-serif";
    ctx.fillText("has completed", w / 2, 470);
    ctx.fillStyle = "#20252B";
    ctx.font = "600 28px Roboto, sans-serif";
    ctx.fillText(opts.trackName, w / 2, 520);
    ctx.fillStyle = "#68648C";
    ctx.font = "400 20px Roboto, sans-serif";
    ctx.fillText("AI Empowerment 2.0  ·  " + (opts.date || ""), w / 2, 575);
    ctx.fillText("Static training record stored on this device only", w / 2, 615);
    ctx.fillStyle = "#E4396E";
    ctx.font = "600 18px Roboto, sans-serif";
    ctx.fillText("Human review, always.", w / 2, 680);
  }

  function drawCertificateWhenReady(canvas, opts, done) {
    function paint() {
      drawCertificate(canvas, opts);
      if (done) done();
    }
    if (certLogo.complete) paint();
    else {
      certLogo.onload = paint;
      certLogo.onerror = paint;
    }
  }

  global.AIA = {
    $: $, $$: $$, esc: esc, phs: phs,
    load: load, save: save, trackState: trackState, persistTrack: persistTrack,
    moduleDone: moduleDone, markModule: markModule, completedCount: completedCount,
    toast: toast, copyText: copyText, toolUrl: toolUrl, openLinks: openLinks,
    scorePrompt: scorePrompt, renderChecker: renderChecker, drawCertificate: drawCertificate,
    drawCertificateWhenReady: drawCertificateWhenReady
  };
})(window);

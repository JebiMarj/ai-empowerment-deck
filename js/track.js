(function () {
  "use strict";
  var A = window.AIA;
  var $ = A.$, $$ = A.$$, esc = A.esc, phs = A.phs;
  var trackId = document.body.getAttribute("data-track");
  var TRACK = trackId === "b" ? window.TRACK_B : window.TRACK_A;
  var TOTAL = TRACK.modules.length;
  var view = "home";

  var TASKS = [
    { tool: "gpt", open: "ChatGPT", why: "Upload the CSV and ask it to sort, dedupe, and flag conflicts — it can analyze files directly and return a clean table or file.", tip: "Ask for a list of every row it changed so you can spot-check against the schedule." },
    { tool: "cl", open: "Claude", why: "Claude is strong at calm, empathetic, natural wording — ideal when tone matters more than speed.", tip: "Give it the customer's exact words and what the client approved (re-clean, credit) — nothing more." },
    { tool: "cl", open: "Claude", why: "Handles long, rambling notes well and can output a tidy SOP as an Artifact you can copy or refine.", tip: "Ask it to list any steps that seem missing or unclear before finalizing." },
    { tool: "gpt", open: "ChatGPT", why: "Image generation and Voice Mode make it great for talking through flyer ideas or social post concepts hands-free.", tip: "Treat images as drafts — the client approves anything public-facing." },
    { tool: "cl", open: "Claude", why: "Comfortable with long documents — ask for a plain-English summary of terms, dates, and responsibilities.", tip: "Never treat AI as legal advice; flag questions to the client." },
    { tool: "gpt", open: "ChatGPT", why: "File & spreadsheet analysis lets it compare two sheets side by side and highlight the differences.", tip: "Verify every price it reports against the original sheet before sharing." }
  ];
  var BA = {
    before: { html: "Write a follow-up email for a cleaning quote.", verdict: [["bad", "Generic & stiff", "No company, no customer, no personality."], ["bad", "Misses details", "Nothing about the home, timing, or her concerns."], ["bad", "No next step", "The customer isn't told what to do."]] },
    after: { html: '<span class="seg r">You are the friendly, professional office assistant for BrightPath Cleaning, a residential cleaning company in Austin, Texas.</span> <span class="seg c">A homeowner, Sarah, asked for a deep-clean quote for her 3-bed, 2-bath home. We sent a quote of [PRICE] three days ago with no reply yet. She has a dog and wants the clean done before family visits next weekend.</span> <span class="seg t">Write a warm follow-up email that reminds her of the quote, mentions we\'re pet-friendly, offers two open time slots ([SLOT 1], [SLOT 2]), and invites questions — no pressure.</span> <span class="seg f">Natural US-English, under 120 words, subject line + body, end with one clear call to action to reply or book.</span> <span class="seg k">Do not invent a discount. Use placeholders for price and times.</span>', verdict: [["good", "Sounds human", "Role + tone guidance = warm, local-office voice."], ["good", "Covers every detail", "Pet, deadline, and slots are all addressed."], ["good", "Safe & checkable", "Placeholders and constraints force you to verify price and times."]] }
  };
  var LEADS = [
    { t: "Quote email", kv: [["Lead", "Jordan (first name only)"], ["Service", "Biweekly standard clean"], ["Home", "2-bed, 2-bath condo"], ["Source", "Website form"], ["Note", "Works from home; prefers mornings"]], p: "You are the friendly office assistant for BrightPath Cleaning, a US residential cleaning company. Write a quote email to [FIRST NAME], who requested a biweekly standard clean for a 2-bed, 2-bath condo. Price: [PRICE] per visit. They work from home and prefer mornings. Thank them, confirm what's included, offer two morning slots ([SLOT 1], [SLOT 2]), and invite questions. Warm US-English, under 150 words, subject line + body.", tip: "Verify the price, inclusions, and slots in the client's pricing sheet and calendar before sending." },
    { t: "SMS follow-up", kv: [["Lead", "Priya (first name only)"], ["Service", "One-time deep clean"], ["Status", "Quote sent, no reply"], ["Channel", "SMS"], ["Goal", "Gentle nudge"]], p: "Write a short, friendly SMS follow-up from Maple Home Services to [FIRST NAME] about the deep-clean quote we sent on [DAY]. Casual but professional US-English, under 220 characters, no pressure, and end with an easy reply option like \"Reply 1 to book or 2 for questions.\"", tip: "Check the client's texting rules and opt-out wording before any SMS goes out." },
    { t: "Objection: “Too expensive”", kv: [["Lead", "Marcus (first name only)"], ["Service", "Weekly office cleaning"], ["Objection", "“Another company quoted less.”"], ["Approved", "[APPROVED OPTIONS]"], ["Goal", "Keep the door open"]], p: "Act as a calm, confident sales assistant for a US commercial cleaning company. A prospect said our weekly office-cleaning quote is higher than another company's. Write a polite reply that acknowledges their concern, explains our value (trained, insured staff; consistent team; quality checks), and offers only these approved options: [APPROVED OPTIONS]. No discounts unless listed. Under 130 words, friendly US-English.", tip: "Never invent a discount or guarantee — only offer what the client has approved." },
    { t: "Objection: “Need to think”", kv: [["Lead", "Dana (first name only)"], ["Service", "Move-out clean"], ["Objection", "“Let me think about it.”"], ["Timing", "Move-out date: [DATE]"], ["Goal", "Helpful, not pushy"]], p: "Write a helpful, low-pressure reply from BrightPath Cleaning to [FIRST NAME], who said they need to think about our move-out cleaning quote. Mention their move-out date [DATE], note that weekend slots tend to fill up, answer common questions (supplies included, how long it takes), and offer to hold a tentative slot. US-English, under 120 words.", tip: "Only say slots “fill up” if it's true for this client — accuracy builds trust." }
  ];
  var SCEN = [
    { e: "🔁", t: "Reschedule request", s: "Customer needs a new day", who: "Customer · SMS", av: "KL", msg: "Hi, something came up at work — can we move Thursday's cleaning? Friday or Monday would work better for me.", goals: ["Quick", "Accommodating", "Clear options"], p: "You're the scheduling assistant for Maple Home Services. A customer asked to move Thursday's cleaning to Friday or Monday. Available: [AVAILABLE SLOTS]. Write a friendly SMS confirming we can help, offering the available options, and asking them to reply with their pick. Under 250 characters, warm US-English." },
    { e: "🧽", t: "Missed-spot complaint", s: "Unhappy with a clean", who: "Customer · Email", av: "RT", msg: "I paid for a deep clean and the baseboards and inside of the microwave were not done. Pretty disappointed, honestly.", goals: ["Calm", "Accountable", "No excuses", "Clear fix"], p: "Act as a calm, caring customer service rep for BrightPath Cleaning. A customer says the baseboards and inside of the microwave were missed during a deep clean. Write a reply that thanks them for telling us, apologizes sincerely without blaming the cleaner, and offers [APPROVED FIX — e.g., free re-clean of missed areas]. Professional, warm US-English, under 140 words. Do not promise refunds." },
    { e: "⭐", t: "5-star Google review", s: "Thank a happy customer", who: "Google review", av: "AM", stars: 5, msg: "Amazing job! The team was on time, super friendly, and our kitchen has never looked this good. Ask for Lina — she's the best!", goals: ["Grateful", "Specific", "Short"], p: "Write a short, genuine reply from the owner of BrightPath Cleaning to this 5-star Google review. Thank them by first name, mention one specific detail they praised (the kitchen, punctuality, Lina), and invite them back. 2–3 sentences, warm US-English, no generic filler.\n\n[PASTE REVIEW]" },
    { e: "⚠️", t: "2-star Google review", s: "Public, careful reply", who: "Google review", av: "JS", stars: 2, msg: "Cleaner showed up an hour late and rushed through the bathrooms. Not what I expected for the price.", goals: ["Public-safe", "Empathetic", "Take it offline"], p: "Write a professional public reply from Maple Home Services to this 2-star Google review. Acknowledge the late arrival and rushed bathrooms, apologize without making excuses or sharing private details, and invite them to contact us at [OFFICE PHONE/EMAIL] so we can make it right. Under 90 words, calm US-English.\n\n[PASTE REVIEW]" }
  ];
  var GPT = [
    { i: "🗂️", t: "Projects", s: "One per workflow", what: "A workspace that keeps chats, files, and instructions together for one ongoing job.", use: ["“BrightPath — Quotes” project holding the approved pricing sheet", "“Reviews” project with tone rules for review replies", "Keeps each workflow's context in one place"], p: "In this project, always use the attached pricing and FAQ. Draft replies in warm US-English and mark any price as [VERIFY]." },
    { i: "🧠", t: "Custom Instructions & Memory", s: "Set it once", what: "Tell ChatGPT how you work so you don't repeat yourself in every chat; Memory can recall preferences over time.", use: ["Default to US-English spelling and a friendly tone", "Always use placeholders for private details", "Review what's remembered and delete anything sensitive"], p: "I'm a VA for US cleaning companies. Write in natural US-English, keep messages concise, and never include real addresses or codes — use placeholders." },
    { i: "🖊️", t: "Canvas", s: "Side-by-side editing", what: "Opens a draft in an editor beside the chat so you can refine specific parts instead of regenerating everything.", use: ["Polish a long recurring-service announcement", "Highlight one paragraph and ask “make this warmer”", "Adjust length or reading level quickly"], p: "Open this newsletter draft in canvas. Tighten it to under 200 words and make the holiday schedule section easier to scan." },
    { i: "📊", t: "File & Spreadsheet Analysis", s: "Upload, analyze, export", what: "Upload CSVs or spreadsheets and have ChatGPT clean, compare, summarize, or chart the data.", use: ["Find duplicate customers in a service list", "Spot scheduling overlaps in a job export", "Summarize which services were booked this month"], p: "Analyze this job export. Flag duplicate rows, overlapping time slots per cleaner, and missing service types. Return a cleaned file and a change log." },
    { i: "🎙️", t: "Voice Mode", s: "Talk it through", what: "Have a spoken conversation — handy for brainstorming or practicing a tricky call.", use: ["Role-play an upset customer call before the real one", "Brainstorm social post ideas hands-free", "Rehearse a polite overdue-payment call"], p: "Role-play as a frustrated customer whose cleaner arrived late. I'll practice staying calm. After 3 exchanges, give me feedback on my tone." }
  ];
  var CL = [
    { i: "📁", t: "Projects", s: "Loaded with company knowledge", what: "A Claude Project holds shared knowledge — pricing, FAQs, SOPs — that every chat inside it can use.", use: ["Upload a cleaning company's service menu, FAQ, and policies", "Answer “Do you clean inside ovens?” using their real policy", "Keep one Project per client to avoid mixing details"], p: "Using only this project's pricing and FAQ files, draft a reply to the customer question below. If the answer isn't in the files, say so and flag it for the client." },
    { i: "🧩", t: "Artifacts", s: "Instant checklists & templates", what: "Claude can produce a standalone, editable output — a checklist, script, or template — in a panel next to the chat.", use: ["Move-out cleaning checklist by room", "Phone script for booking calls", "Reusable email template with placeholders"], p: "Create an artifact: a printable move-out cleaning checklist grouped by room, with checkboxes and a final quality-check section." },
    { i: "📚", t: "Long-Document Review", s: "Read the whole thing", what: "Claude handles long inputs well — full call transcripts, service agreements, or multi-page SOPs.", use: ["Summarize a long client onboarding call into decisions + to-dos", "Find conflicting rules across two SOP versions", "Pull key dates and responsibilities from an agreement"], p: "Read this full call transcript. Give me: 1) decisions made, 2) action items with owners, 3) open questions to confirm with the client." },
    { i: "🎨", t: "Styles", s: "Match each brand voice", what: "Styles let you set how Claude writes — use a preset or create a custom style from sample writing.", use: ["A “BrightPath — warm & bubbly” style", "A “Maple Commercial — crisp & formal” style", "Switch styles per client instead of re-explaining tone"], p: "Create a writing style from these three approved sample emails: friendly, upbeat, short sentences, no jargon, signs off with “The BrightPath Team.”" }
  ];

  var leadIdx = 0, scenIdx = 1;
  var timerIv = null, timerLeft = 300, timerEnd = 0;

  function state() { return A.trackState(trackId)[trackId]; }
  function doneCount() { return A.completedCount(trackId, TOTAL); }
  function isDone(id) { return A.moduleDone(trackId, id); }

  function setHash(h) {
    if (location.hash !== "#" + h) location.hash = h;
    else render();
  }

  function parseHash() {
    var h = (location.hash || "#home").slice(1);
    if (!h) h = "home";
    return h;
  }

  function renderSidebar() {
    var html = '<div class="side-label">Modules</div>';
    TRACK.modules.forEach(function (m) {
      html += '<button class="side-link' + (view === "m" + m.id ? " on" : "") + (isDone(m.id) ? " done" : "") + '" data-go="m' + m.id + '"><span class="n">' + ("0" + m.id).slice(-2) + '</span><span>' + esc(m.title) + "</span>" + (isDone(m.id) ? '<span class="ok">✓</span>' : "") + "</button>";
    });
    html += '<div class="side-label">Tools</div>';
    html += '<button class="side-link' + (view === "builder" ? " on" : "") + '" data-go="builder">' + (trackId === "a" ? "Prompt builder" : "Workflow builder") + "</button>";
    if (trackId === "a") html += '<button class="side-link' + (view === "checker" ? " on" : "") + '" data-go="checker">Prompt checker</button>';
    html += '<button class="side-link' + (view === "library" ? " on" : "") + '" data-go="library">Prompt library</button>';
    html += '<button class="side-link' + (view === "certificate" ? " on" : "") + '" data-go="certificate">Certificate</button>';
    $("#sidebar").innerHTML = html;
    $$("#sidebar .side-link").forEach(function (b) {
      b.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        setHash(b.getAttribute("data-go"));
      });
    });
    var n = doneCount();
    $("#progLabel").textContent = n + " / " + TOTAL + " modules";
    $("#progBar").style.width = (n / TOTAL * 100) + "%";
    var arc = $("#progArc");
    if (arc) {
      var circ = 2 * Math.PI * 22;
      arc.style.strokeDasharray = String(circ);
      arc.style.strokeDashoffset = String(circ * (1 - n / TOTAL));
    }
    var xp = $("#xpBadge");
    if (xp) xp.textContent = (n * 100) + " XP";
  }

  function moduleQuiz(modId) {
    return (window.QuestionBank && QuestionBank.moduleQuestions(trackId, modId)) || [];
  }
  function quizStore() {
    var st = state();
    if (!st.quizzesV2) st.quizzesV2 = {};
    return st;
  }
  function typeLabel(type) {
    return { mcq: "Multiple choice", tf: "True / false", scenario: "Scenario", poll: "Poll", open: "Prompt challenge" }[type] || type;
  }
  function quizHtml(modId) {
    var qs = moduleQuiz(modId);
    var saved = (quizStore().quizzesV2 || {})[modId] || {};
    var gradedN = qs.filter(function (q) { return QuestionBank.graded(q); }).length;
    var html = '<div class="card quiz" id="quiz"><h3>Module quiz</h3><p class="muted">Answer every question. Graded items show instant feedback. Polls have no right answer. Prompt challenges show a model answer and checklist after you submit. Pass with at least ' + Math.ceil(gradedN * 0.67) + " of " + gradedN + " graded questions correct.</p>";
    qs.forEach(function (q, i) {
      var ans = saved[i];
      html += '<div class="qcard" data-q="' + i + '"><div class="tag" style="color:var(--cyan)">' + esc(typeLabel(q.type)) + " · " + q.points + " pts · " + q.time + 's</div><h4>' + (i + 1) + ". " + esc(q.prompt) + "</h4>";
      if (q.type === "open") {
        html += '<label class="fld">Your answer<textarea class="open-ans" data-q="' + i + '"' + (ans !== undefined ? " disabled" : "") + ">" + (ans && ans.text ? esc(ans.text) : "") + "</textarea></label>";
        if (ans === undefined) html += '<button class="btn open-submit" data-q="' + i + '">Submit and reveal</button>';
        else html += '<div class="feedback ok">Model answer</div><pre class="prompt">' + esc(q.model) + '</pre><ul class="list">' + q.checklist.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>";
      } else {
        (q.options || []).forEach(function (opt, j) {
          var cls = "opt";
          if (ans !== undefined) {
            if (q.type === "poll") { if (j === ans) cls += " pick"; }
            else if (j === q.correct) cls += " right";
            else if (j === ans) cls += " wrong";
          }
          html += '<button class="' + cls + '" data-q="' + i + '" data-a="' + j + '"' + (ans !== undefined ? " disabled" : "") + ">" + esc(opt) + "</button>";
        });
        if (ans !== undefined) {
          if (q.type === "poll") html += '<div class="feedback ok">' + esc(q.explain) + "</div>";
          else html += '<div class="feedback ' + (ans === q.correct ? "ok" : "no") + '">' + (ans === q.correct ? "Correct. " : "Not quite. ") + esc(q.explain) + "</div>";
        }
      }
      html += "</div>";
    });
    html += '<div id="quizResult"></div></div>';
    return html;
  }

  function bindQuiz(modId) {
    var qs = moduleQuiz(modId);
    var st = quizStore();
    if (!st.quizzesV2[modId]) st.quizzesV2[modId] = {};
    $$("#quiz .opt").forEach(function (b) {
      b.addEventListener("click", function () {
        var qi = +b.getAttribute("data-q");
        var ai = +b.getAttribute("data-a");
        if (st.quizzesV2[modId][qi] !== undefined) return;
        st.quizzesV2[modId][qi] = ai;
        A.persistTrack(trackId, { quizzesV2: st.quizzesV2 });
        if (QuestionBank.graded(qs[qi]) && ai === qs[qi].correct && window.Reach) window.Reach.burst();
        render();
      });
    });
    $$("#quiz .open-submit").forEach(function (b) {
      b.addEventListener("click", function () {
        var qi = +b.getAttribute("data-q");
        var box = $('.open-ans[data-q="' + qi + '"]');
        var text = (box && box.value || "").trim();
        if (!text) {
          var card = b.closest(".qcard");
          var msg = card && card.querySelector(".open-need");
          if (!msg && card) {
            msg = document.createElement("div");
            msg.className = "feedback no open-need";
            card.appendChild(msg);
          }
          if (msg) msg.textContent = "Write an answer before you submit.";
          return;
        }
        st.quizzesV2[modId][qi] = { text: text };
        A.persistTrack(trackId, { quizzesV2: st.quizzesV2 });
        render();
      });
    });
    finishQuiz(modId);
  }

  function finishQuiz(modId) {
    var qs = moduleQuiz(modId);
    var saved = (quizStore().quizzesV2 || {})[modId] || {};
    var answered = Object.keys(saved).length;
    if (answered < qs.length) return;
    var gradedQs = qs.filter(function (q) { return QuestionBank.graded(q); });
    var correct = 0;
    qs.forEach(function (q, i) { if (QuestionBank.graded(q) && saved[i] === q.correct) correct++; });
    var need = Math.ceil(gradedQs.length * 0.67);
    var box = $("#quizResult");
    if (!box) return;
    if (correct >= need) {
      A.markModule(trackId, modId);
      box.innerHTML = '<div class="status ok">Passed — ' + correct + " / " + gradedQs.length + " graded questions. Module complete.</div>";
    } else {
      box.innerHTML = '<div class="status">Score ' + correct + " / " + gradedQs.length + '. Need ' + need + ' to pass. <button class="btn" id="retryQuiz" style="margin-left:8px">Retry quiz</button></div>';
      var retry = $("#retryQuiz");
      if (retry) retry.addEventListener("click", function () {
        var st = quizStore();
        st.quizzesV2[modId] = {};
        A.persistTrack(trackId, { quizzesV2: st.quizzesV2 });
        render();
      });
    }
    renderSidebar();
  }

  function moduleNav(id) {
    var prev = id > 1 ? '<button class="btn" data-go="m' + (id - 1) + '">← Previous module</button>' : '<a class="btn" href="index.html">← All tracks</a>';
    var next = id < TOTAL ? '<button class="btn primary" data-go="m' + (id + 1) + '">Next module →</button>' : '<button class="btn primary" data-go="certificate">Certificate →</button>';
    return '<div class="mod-nav">' + prev + next + "</div>";
  }

  function renderHome() {
    var n = doneCount();
    var html = '<div class="eyebrow"><b>' + TRACK.short + "</b> " + esc(TRACK.name) + "</div>";
    html += "<h2>Welcome to <em>" + esc(TRACK.name) + "</em></h2>";
    html += '<p class="lede">' + (trackId === "a"
      ? "Ten modules for virtual assistants using ChatGPT and Claude. Keep every original practice from the first deck, plus a prompt builder, checker, library, quizzes, and a certificate."
      : "Ten modules for team leads, admins, and managers. Use Grok, ChatGPT, and Claude together: research, draft, review, then a human approval.") + "</p>";
    html += '<div class="card"><div class="row between"><strong>Your progress</strong><span class="muted">' + n + " / " + TOTAL + '</span></div><div class="progress-mini" style="margin-top:10px"><i style="width:' + (n / TOTAL * 100) + '%"></i></div></div>';
    html += '<div class="grid2">';
    TRACK.modules.forEach(function (m) {
      html += '<button class="card" data-go="m' + m.id + '" style="text-align:left"><div class="tag" style="color:var(--cyan)">Module ' + m.id + (isDone(m.id) ? " · complete" : "") + "</div><h3 style=\"margin-top:8px\">" + esc(m.title) + "</h3><p class=\"muted\" style=\"margin-top:6px\">" + esc(m.lede) + "</p></button>";
    });
    html += "</div>";
    html += '<div class="row"><button class="btn primary" data-go="m1">Start module 1 →</button><button class="btn" data-go="library">Open prompt library</button></div>';
    $("#main").innerHTML = html;
  }

  function renderModule(id) {
    var m = TRACK.modules[id - 1];
    if (!m) { setHash("home"); return; }
    var html = '<div class="eyebrow"><b>' + ("0" + id).slice(-2) + "</b> " + esc(m.eyebrow) + "</div>";
    html += "<h2>" + esc(m.title) + "</h2>";
    html += '<p class="lede">' + esc(m.lede) + "</p>";
    if (isDone(id)) html += '<div class="complete-chip">✓ Module complete</div>';
    html += '<div class="stack" style="margin-top:18px">' + m.html + "</div>";
    html += quizHtml(id);
    html += moduleNav(id);
    $("#main").innerHTML = html;
    bindModule(id);
    bindQuiz(id);
  }

  function renderBuilderA() {
    $("#main").innerHTML = '<div class="eyebrow"><b>Tool</b> Prompt builder</div><h2>Build a <em>5-part prompt</em></h2><p class="lede">Fill in the five parts. The site assembles a copyable prompt for ChatGPT or Claude. Nothing is sent to an AI from this page.</p>' +
      '<div class="builder-grid"><div class="card stack">' +
      '<label class="fld">Role<textarea id="bRole" placeholder="You are the friendly office assistant for BrightPath Cleaning."></textarea></label>' +
      '<label class="fld">Context<textarea id="bCtx" placeholder="A homeowner asked for a deep-clean quote. We sent [PRICE] three days ago."></textarea></label>' +
      '<label class="fld">Task<textarea id="bTask" placeholder="Write a warm follow-up email that offers two time slots."></textarea></label>' +
      '<label class="fld">Format<textarea id="bFmt" placeholder="US-English, under 120 words, subject line + body."></textarea></label>' +
      '<label class="fld">Constraints<textarea id="bCon" placeholder="Do not invent a discount. Use placeholders for price and times."></textarea></label>' +
      '<div class="row"><button class="btn primary" id="buildBtn">Generate prompt</button><button class="btn" id="fillSample">Use sample</button></div></div>' +
      '<div class="card stack" data-copy-host><div class="row between"><h3>Generated prompt</h3><button class="copy">📋 Copy Prompt</button></div><pre class="prompt" id="builtPrompt">Fill in the fields and generate a prompt.</pre><div class="row" id="builtLinks"></div><div id="builtScore"></div></div></div>';
    $("#fillSample").addEventListener("click", function () {
      $("#bRole").value = "You are the friendly office assistant for BrightPath Cleaning, a US residential cleaning company.";
      $("#bCtx").value = "Jordan asked for a biweekly standard clean for a 2-bed, 2-bath condo. They work from home and prefer mornings. Price: [PRICE].";
      $("#bTask").value = "Write a quote email that thanks them, confirms what is included, offers two morning slots, and invites questions.";
      $("#bFmt").value = "Warm US-English, under 150 words, subject line + body.";
      $("#bCon").value = "Do not invent a discount. Use placeholders for price and times. Do not include a full address.";
    });
    $("#buildBtn").addEventListener("click", function () {
      var parts = [$("#bRole").value, $("#bCtx").value, $("#bTask").value, $("#bFmt").value, $("#bCon").value].map(function (s) { return s.trim(); }).filter(Boolean);
      var prompt = parts.join("\n");
      $("#builtPrompt").innerHTML = prompt ? phs(prompt) : "Add at least one field to generate a prompt.";
      $("#builtLinks").innerHTML = prompt ? A.openLinks(prompt, ["gpt", "cl"]) : "";
      $("#builtScore").innerHTML = prompt ? A.renderChecker(A.scorePrompt(prompt)) : "";
    });
  }

  function renderChecker() {
    $("#main").innerHTML = '<div class="eyebrow"><b>Tool</b> Rule-based checker</div><h2>Score a prompt <em>without AI</em></h2><p class="lede">Paste any prompt. The checker looks for Role, Context, Task, Format, and Constraints, then gives tips. This is pattern matching on this page only.</p>' +
      '<div class="card stack"><label class="fld">Your prompt<textarea id="checkIn" style="min-height:160px" placeholder="Paste a prompt here"></textarea></label><button class="btn primary" id="checkBtn">Score prompt</button><div id="checkOut"></div></div>';
    $("#checkBtn").addEventListener("click", function () {
      $("#checkOut").innerHTML = A.renderChecker(A.scorePrompt($("#checkIn").value));
    });
  }

  function renderBuilderB() {
    $("#main").innerHTML = '<div class="eyebrow"><b>Tool</b> Workflow builder</div><h2>Plan a <em>three-tool workflow</em></h2><p class="lede">Describe the management task. The builder writes a multi-step prompt plan for Grok, ChatGPT, and Claude. You copy each step into the matching tool.</p>' +
      '<div class="builder-grid"><div class="card stack">' +
      '<label class="fld">Management task<input id="wTask" type="text" placeholder="Weekly ops recap after two late arrivals"></label>' +
      '<label class="fld">Audience<input id="wAud" type="text" placeholder="BrightPath Cleaning owner + internal VA team"></label>' +
      '<label class="fld">Facts you already have<textarea id="wFacts" placeholder="Two late arrivals, one missed-spot complaint, no approved refund."></textarea></label>' +
      '<label class="fld">Need live research?<select id="wLive"><option value="yes">Yes — start with Grok</option><option value="no">No — start with ChatGPT</option></select></label>' +
      '<label class="fld">Final outputs<textarea id="wOut" placeholder="Client update email + internal coaching note"></textarea></label>' +
      '<button class="btn primary" id="wfBtn">Generate workflow</button></div>' +
      '<div class="card stack" id="wfOut"><p class="muted">Your multi-step plan will appear here.</p></div></div>';
    $("#wfBtn").addEventListener("click", function () {
      var task = $("#wTask").value.trim() || "[MANAGEMENT TASK]";
      var aud = $("#wAud").value.trim() || "[AUDIENCE]";
      var facts = $("#wFacts").value.trim() || "[PASTE FACTS]";
      var live = $("#wLive").value === "yes";
      var out = $("#wOut").value.trim() || "[FINAL OUTPUTS]";
      var steps = [];
      if (live) {
        steps.push({ tool: "Grok", cls: "gk", prompt: "Find current, publicly available information relevant to: " + task + ". List 5 bullet facts with source names. Flag anything uncertain. Do not invent statistics." });
      }
      steps.push({ tool: "ChatGPT", cls: "gpt", prompt: "You are an operations lead for Create & Reach. Task: " + task + ". Audience: " + aud + ". Using only these facts, draft a structured output for: " + out + ". Use headings or a table. Do not invent metrics or promises.\n\nFACTS:\n" + facts + (live ? "\n\n[PASTE VERIFIED GROK NOTES]" : "") });
      steps.push({ tool: "Claude", cls: "cl", prompt: "Review the ChatGPT draft for " + task + ". Check clarity, missing owners, unsupported claims, and privacy. Rewrite the final pieces for: " + out + ". List every change. Keep placeholders for private details.\n\n[PASTE CHATGPT DRAFT + FACTS]" });
      var html = "<h3>Your workflow plan</h3><p class=\"muted\">Copy each prompt into the named tool. Review before sending.</p>";
      steps.forEach(function (s, i) {
        html += '<div class="wf-step" data-copy-host><div class="tooltag">' + (i + 1) + " · " + s.tool + '</div><div class="stack"><pre class="prompt">' + phs(s.prompt) + '</pre><div class="row"><button class="copy">📋 Copy Prompt</button>' + A.openLinks(s.prompt, [s.cls]) + "</div></div></div>";
      });
      html += '<div class="reminder">Human review required: names, times, prices, and approved remedies.</div>';
      $("#wfOut").innerHTML = html;
    });
  }

  function renderLibrary() {
    var cats = ["All"];
    TRACK.library.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
    var html = '<div class="eyebrow"><b>Tool</b> Prompt library</div><h2>Search and copy <em>ready prompts</em></h2><p class="lede">Filter by category or search the text. Copy a prompt, then open it in ' + (trackId === "a" ? "ChatGPT or Claude" : "Grok, ChatGPT, or Claude") + ".</p>";
    html += '<label class="fld">Search<input type="search" id="libSearch" placeholder="Search prompts"></label>';
    html += '<div class="lib-filters" id="libFilters">' + cats.map(function (c, i) { return '<button class="task' + (i === 0 ? " on" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>"; }).join("") + "</div>";
    html += '<div class="stack" id="libList"></div>';
    $("#main").innerHTML = html;
    var cat = "All";
    function draw() {
      var q = ($("#libSearch").value || "").toLowerCase();
      var items = TRACK.library.filter(function (p) {
        var okCat = cat === "All" || p.cat === cat;
        var okQ = !q || (p.title + " " + p.prompt + " " + p.cat).toLowerCase().indexOf(q) >= 0;
        return okCat && okQ;
      });
      $("#libList").innerHTML = items.length ? items.map(function (p) {
        return '<div class="card lib-card" data-copy-host><div class="row between"><div><div class="tag" style="color:var(--cyan)">' + esc(p.cat) + "</div><h3>" + esc(p.title) + '</h3></div><button class="copy">📋 Copy Prompt</button></div><pre class="prompt">' + phs(p.prompt) + '</pre><div class="row">' + A.openLinks(p.prompt, TRACK.tools) + "</div></div>";
      }).join("") : '<div class="card"><p class="muted">No prompts match that search.</p></div>';
    }
    $("#libSearch").addEventListener("input", draw);
    $$("#libFilters .task").forEach(function (b) {
      b.addEventListener("click", function () {
        cat = b.getAttribute("data-cat");
        $$("#libFilters .task").forEach(function (x) { x.classList.toggle("on", x === b); });
        draw();
      });
    });
    draw();
  }

  function renderCertificate() {
    var n = doneCount();
    var st = state();
    var ready = n === TOTAL;
    var html = '<div class="eyebrow"><b>Finish</b> Certificate</div><h2>Your <em>completion certificate</em></h2>';
    html += '<p class="lede">Complete all ' + TOTAL + " modules to unlock a printable certificate. Your name stays on this device.</p>";
    html += '<div class="card stack no-print"><label class="fld">Your name<input type="text" id="certName" maxlength="60" value="' + esc(st.name || "") + '" placeholder="First and last name"></label>';
    html += '<p class="muted">Progress: ' + n + " / " + TOTAL + " modules complete.</p>";
    if (!ready) html += '<div class="status">Finish every module quiz to unlock the certificate.</div>';
    var canExport = ready && !!st.certDate;
    html += '<div class="row"><button class="btn primary" id="makeCert"' + (ready ? "" : " disabled") + ">Generate certificate</button><button class=\"btn\" id=\"printCert\"" + (canExport ? "" : " disabled") + ">Print</button><button class=\"btn\" id=\"dlCert\"" + (canExport ? "" : " disabled") + ">Download PNG</button></div></div>";
    html += '<div class="cert-preview" id="certPreview"><img class="cert-logo" src="assets/create-reach-logo-header.webp" alt="Create &amp; Reach Virtual Assistant Services" /><p>Create &amp; Reach · VA Training</p><h2>Certificate of Completion</h2><p>This certifies that</p><div class="who-name" id="certWho">' + esc(st.name || "Learner") + "</div><p>has completed</p><p><strong>" + esc(TRACK.name) + "</strong></p><p>AI Empowerment 2.0 · " + esc(st.certDate || "") + "</p></div>";
    html += '<canvas id="certCanvas" class="hidden" width="1400" height="900"></canvas>';
    $("#main").innerHTML = html;
    $("#makeCert").addEventListener("click", function () {
      if (doneCount() !== TOTAL) return;
      var name = ($("#certName").value || "").trim() || "Learner";
      var date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
      A.persistTrack(trackId, { name: name, certDate: date });
      $("#certWho").textContent = name;
      renderCertificate();
    });
    $("#printCert").addEventListener("click", function () { if (doneCount() === TOTAL && state().certDate) window.print(); });
    $("#dlCert").addEventListener("click", function () {
      if (doneCount() !== TOTAL || !state().certDate) return;
      var canvas = $("#certCanvas");
      A.drawCertificateWhenReady(canvas, { name: ($("#certName").value || state().name || "Learner").trim(), trackName: TRACK.name, date: state().certDate || new Date().toLocaleDateString("en-US") }, function () {
        var a = document.createElement("a");
        a.href = canvas.toDataURL("image/png");
        a.download = "ai-empowerment-certificate.png";
        a.click();
      });
    });
  }

  function setBA(v) {
    var tg = $("#baToggle");
    if (!tg) return;
    var btns = $$("button", tg);
    btns.forEach(function (b) { b.classList.toggle("on", b.dataset.v === v); });
    tg.classList.toggle("after", v === "after");
    var on = btns.filter(function (b) { return b.dataset.v === v; })[0];
    var k = $(".knob", tg);
    if (on && k) { k.style.left = on.offsetLeft + "px"; k.style.width = on.offsetWidth + "px"; }
    var p = $("#baPrompt");
    p.innerHTML = BA[v].html.replace(/\[[^\]]+\]/g, function (m) { return '<span class="ph">' + m + "</span>"; });
    p.style.borderColor = v === "after" ? "rgba(228,57,110,.45)" : "rgba(196,42,92,.4)";
    $("#baVerdict").innerHTML = BA[v].verdict.map(function (x) {
      return '<div class="card ' + x[0] + '"><b>' + (x[0] === "good" ? "✓ " : "✕ ") + x[1] + "</b>" + x[2] + "</div>";
    }).join("");
  }

  function renderLeads() {
    if (!$("#leadTabs")) return;
    $("#leadTabs").innerHTML = LEADS.map(function (l, i) {
      return '<button class="tab' + (i === leadIdx ? " on" : "") + '" data-i="' + i + '"><span class="num">0' + (i + 1) + "</span>" + esc(l.t) + "</button>";
    }).join("");
    var l = LEADS[leadIdx];
    $("#leadPanel").innerHTML = '<div class="card sample"><div class="tag" style="color:var(--cyan)">Inquiry details (sample)</div><div class="kv">' + l.kv.map(function (k) { return "<span>" + esc(k[0]) + "</span><span>" + phs(k[1]) + "</span>"; }).join("") + '</div><div class="reminder">⚠️ <span>' + esc(l.tip) + '</span></div></div>' +
      '<div class="card" data-copy-host><div class="row between"><div class="tag" style="color:var(--em)">VA prompt · ' + esc(l.t) + '</div><button class="copy">📋 Copy Prompt</button></div><pre class="prompt">' + phs(l.p) + '</pre><div class="row">' + A.openLinks(l.p, ["gpt", "cl"]) + "</div></div>";
    $$("#leadTabs .tab").forEach(function (b) {
      b.addEventListener("click", function () { leadIdx = +b.dataset.i; renderLeads(); });
    });
  }

  function renderScen() {
    if (!$("#scenList")) return;
    $("#scenList").innerHTML = SCEN.map(function (s, i) {
      return '<button class="sbtn' + (i === scenIdx ? " on" : "") + '" data-i="' + i + '"><span class="e">' + s.e + "</span><span><b>" + esc(s.t) + "</b><small>" + esc(s.s) + "</small></span></button>";
    }).join("");
    var s = SCEN[scenIdx];
    $("#scenMsg").innerHTML = '<div class="tag" style="color:var(--cyan)">Incoming message (sample)</div><div class="bubble"><div class="who"><span class="av">' + s.av + "</span>" + esc(s.who) + (s.stars ? ' · <span class="stars">' + "★★★★★".slice(0, s.stars) + '<span style="color:var(--dim)">' + "★★★★★".slice(0, 5 - s.stars) + "</span></span>" : "") + "</div>" + esc(s.msg) + '</div><div><div class="tag" style="color:var(--dim);margin:10px 0">Tone goals</div><div class="goals">' + s.goals.map(function (g) { return '<span class="pill">' + esc(g) + "</span>"; }).join("") + '</div></div><div class="reminder">👀 <span>Check the reply against what actually happened and what the client approved.</span></div>';
    $("#scenPrompt").innerHTML = '<div class="row between"><div class="tag" style="color:var(--em)">VA prompt</div><button class="copy">📋 Copy Prompt</button></div><pre class="prompt">' + phs(s.p) + '</pre><div class="row">' + A.openLinks(s.p, ["gpt", "cl"]) + "</div>";
    $$("#scenList .sbtn").forEach(function (b) {
      b.addEventListener("click", function () { scenIdx = +b.dataset.i; renderScen(); });
    });
  }

  function feats(list, featsSel, detSel) {
    if (!$(featsSel)) return;
    var idx = 0;
    function draw() {
      $(featsSel).innerHTML = list.map(function (f, i) {
        return '<button class="feat' + (i === idx ? " on" : "") + '" data-i="' + i + '"><span class="fi">' + f.i + "</span><span><b>" + esc(f.t) + "</b><br><small>" + esc(f.s) + "</small></span></button>";
      }).join("");
      var f = list[idx];
      $(detSel).innerHTML = '<div class="card"><div class="k">What it is · ' + esc(f.t) + "</div><p>" + esc(f.what) + '</p></div><div class="card"><div class="k">Cleaning-business VA use cases</div><ul class="list">' + f.use.map(function (u) { return "<li>" + esc(u) + "</li>"; }).join("") + '</ul></div><div class="card" data-copy-host><div class="row between"><div class="k" style="margin:0">Try this</div><button class="copy">📋 Copy Prompt</button></div><pre class="prompt">' + phs(f.p) + "</pre></div>";
      $$(featsSel + " .feat").forEach(function (b) {
        b.addEventListener("click", function () { idx = +b.dataset.i; draw(); });
      });
    }
    draw();
  }

  function checklist(sel, cb) {
    $$(sel + " .chk").forEach(function (b) {
      b.addEventListener("click", function () { b.classList.toggle("on"); if (cb) cb(); });
    });
  }

  function bindTimer() {
    var ring = $("#ring");
    if (!ring) return;
    var TOTALT = 300, C = 2 * Math.PI * 118;
    ring.style.strokeDasharray = C;
    function fmt(s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
    function paint() {
      $("#tDisplay").textContent = fmt(timerLeft);
      ring.style.strokeDashoffset = C * (1 - timerLeft / TOTALT);
    }
    function setState(st, label) {
      var t = $("#timer");
      t.classList.toggle("running", st === "run");
      t.classList.toggle("done", st === "done");
      $("#tLabel").textContent = label;
    }
    function tick() {
      timerLeft = Math.max(0, Math.round((timerEnd - Date.now()) / 1000));
      paint();
      if (timerLeft <= 0) {
        clearInterval(timerIv); timerIv = null;
        setState("done", "Time's up!");
        $("#tStart").textContent = "▶ Start";
      }
    }
    $("#tStart").addEventListener("click", function () {
      if (timerIv) return;
      if (timerLeft <= 0) timerLeft = TOTALT;
      timerEnd = Date.now() + timerLeft * 1000;
      timerIv = setInterval(tick, 250);
      setState("run", "Practice in progress");
      $("#tStart").textContent = "▶ Running";
    });
    $("#tPause").addEventListener("click", function () {
      if (!timerIv) return;
      clearInterval(timerIv); timerIv = null;
      setState("pause", "Paused");
      $("#tStart").textContent = "▶ Resume";
    });
    $("#tReset").addEventListener("click", function () {
      clearInterval(timerIv); timerIv = null;
      timerLeft = TOTALT; paint();
      setState("idle", "Ready");
      $("#tStart").textContent = "▶ Start";
    });
    paint();
  }

  function bindModule(id) {
    if (trackId === "a" && id === 2 && $("#exOpen")) {
      var sample = $(".prompt", $("#exOpen").parentElement);
      if (sample) $("#exOpen").innerHTML = A.openLinks(sample.innerText.trim(), ["gpt", "cl"]);
    }
    if ($("#tasks")) {
      $$("#tasks .task").forEach(function (b) {
        b.addEventListener("click", function () {
          var t = TASKS[+b.dataset.t];
          $$("#tasks .task").forEach(function (x) { x.classList.toggle("on", x === b); });
          $("#tGPT").classList.toggle("pick", t.tool === "gpt");
          $("#tGPT").classList.toggle("dim", t.tool !== "gpt");
          $("#tCL").classList.toggle("pick", t.tool === "cl");
          $("#tCL").classList.toggle("dim", t.tool !== "cl");
          var col = t.tool === "gpt" ? "var(--gpt)" : "var(--claude)";
          $("#why").innerHTML = '<div><div class="k">Open</div><div class="open" style="color:' + col + '">' + t.open + ' →</div></div><div><div class="k">Why</div><p>' + esc(t.why) + '</p></div><div><div class="k">Pro tip</div><p>' + esc(t.tip) + "</p></div>";
        });
      });
    }
    if ($("#baToggle")) {
      $$("#baToggle button").forEach(function (b) { b.addEventListener("click", function () { setBA(b.dataset.v); }); });
      setBA("before");
    }
    $$("[data-check]").forEach(function (b) {
      b.addEventListener("click", function () {
        var idf = b.getAttribute("data-check");
        $("#" + idf + "out").innerHTML = A.renderChecker(A.scorePrompt($("#" + idf).value));
      });
    });
    renderLeads();
    renderScen();
    feats(GPT, "#gptFeats", "#gptDetail");
    feats(CL, "#clFeats", "#clDetail");
    $$(".flip").forEach(function (b) { b.addEventListener("click", function () { b.classList.toggle("on"); }); });
    if ($("#sendChecks")) {
      checklist("#sendChecks", function () {
        var n = $$("#sendChecks .chk.on").length, t = $$("#sendChecks .chk").length, s = $("#sendStatus");
        s.classList.toggle("ok", n === t);
        s.textContent = n === t ? "✓ Ready to send — you've reviewed everything" : "Not ready — " + n + " / " + t + " checked";
      });
    }
    if ($("#libChecks")) {
      var LKEY = "cnr-ai-deck-lib";
      function libUpdate() {
        var all = $$("#libChecks .chk"), n = all.filter(function (b) { return b.classList.contains("on"); }).length;
        $("#libCount").textContent = n + "/" + all.length;
        $("#libBar").style.width = (n / all.length * 100) + "%";
        try { localStorage.setItem(LKEY, JSON.stringify(all.map(function (b) { return b.classList.contains("on"); }))); } catch (e) {}
      }
      try {
        var saved = JSON.parse(localStorage.getItem(LKEY) || "[]");
        $$("#libChecks .chk").forEach(function (b, i) { if (saved[i]) b.classList.add("on"); });
      } catch (e) {}
      checklist("#libChecks", libUpdate);
      libUpdate();
    }
    if ($("#capChecks")) checklist("#capChecks");
    bindTimer();
  }

  function bindGo() {
    $$("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { setHash(b.getAttribute("data-go")); });
    });
  }

  function render() {
    if (timerIv) { clearInterval(timerIv); timerIv = null; }
    view = parseHash();
    renderSidebar();
    if (view === "home") renderHome();
    else if (view === "builder") trackId === "a" ? renderBuilderA() : renderBuilderB();
    else if (view === "checker" && trackId === "a") renderChecker();
    else if (view === "library") renderLibrary();
    else if (view === "certificate") renderCertificate();
    else if (/^m\d+$/.test(view)) renderModule(+view.slice(1));
    else { view = "home"; renderHome(); }
    bindGo();
    window.scrollTo(0, 0);
  }

  $("#menuBtn").addEventListener("click", function () { document.body.classList.toggle("nav-open"); });
  window.addEventListener("hashchange", render);
  render();
})();

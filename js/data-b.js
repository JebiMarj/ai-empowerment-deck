window.TRACK_B = {
  id: "b",
  name: "Team Leads, Admins & Management Track",
  short: "Track B",
  tools: ["gk", "gpt", "cl"],
  modules: [
    {
      id: 1,
      title: "Which tool to open first",
      eyebrow: "Choose the starting point",
      lede: "Team leads get more done when Grok, ChatGPT, and Claude each have a job. Open the tool that matches the first step, then chain the others.",
      html: `
        <div class="table-wrap">
          <table class="cmp-table">
            <thead><tr><th>Need</th><th>Open first</th><th>Why</th><th>Then</th></tr></thead>
            <tbody>
              <tr><td>Current info, local news, or a live web check</td><td>Grok</td><td>Useful when the answer depends on what is happening now</td><td>Paste the verified notes into ChatGPT or Claude</td></tr>
              <tr><td>Drafts, tables, structured lists, spreadsheet cleanup</td><td>ChatGPT</td><td>Strong at organized outputs and file work</td><td>Send the draft to Claude for tone or policy review</td></tr>
              <tr><td>Long documents, SOP writing, careful review</td><td>Claude</td><td>Strong at reading a lot of text and writing clearly</td><td>Use ChatGPT to turn the SOP into a checklist or tracker</td></tr>
              <tr><td>A full management workflow</td><td>Depends on step 1</td><td>No single tool should own research, drafting, and review</td><td>Chain all three with a human check at the end</td></tr>
            </tbody>
          </table>
        </div>
        <div class="grid3">
          <div class="card tool gk"><div class="top"><div class="badge">X</div><div><h3>Grok</h3><div class="muted">Live research &amp; current info</div></div></div><p class="muted">Use for timely questions. Copy the useful facts out — do not treat a live answer as final policy.</p></div>
          <div class="card tool gpt"><div class="top"><div class="badge">G</div><div><h3>ChatGPT</h3><div class="muted">Drafting &amp; structured outputs</div></div></div><p class="muted">Use for reports, tables, schedules, and first drafts your team can edit.</p></div>
          <div class="card tool cl"><div class="top"><div class="badge">C</div><div><h3>Claude</h3><div class="muted">Long docs, review &amp; SOPs</div></div></div><p class="muted">Use for careful reading, SOP language, and a second-pass quality review.</p></div>
        </div>
        <div class="reminder">Feature names and live-search behavior change often. Verify anything time-sensitive in the original source before you brief the team.</div>`
    },
    {
      id: 2,
      title: "Chaining tools in one workflow",
      eyebrow: "Research → draft → review",
      lede: "A simple chain: Grok gathers current context, ChatGPT drafts the structured output, Claude reviews the long document and tightens the SOP language.",
      html: `
        <div class="flow">
          <div class="st">1 · Grok: current facts</div><div class="ar">→</div>
          <div class="st">2 · ChatGPT: structured draft</div><div class="ar">→</div>
          <div class="st h">3 · Claude: review &amp; SOP language</div><div class="ar">→</div>
          <div class="st">4 · Human: approve &amp; send</div>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><h3>Step 1 · Grok research prompt</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">Find current, publicly available guidance on [TOPIC] that a US cleaning-company manager should know this month. List 5 bullet facts with the source name. Flag anything uncertain. Do not invent statistics.</pre>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><h3>Step 2 · ChatGPT draft prompt</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">You are an operations lead for a US cleaning company. Using only the notes below, draft a one-page team brief with: summary, 5 action items, owners, and due dates. Use a table. Do not add facts that are not in the notes.

[PASTE GROK NOTES]</pre>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><h3>Step 3 · Claude review prompt</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">Review this team brief for clarity, missing owners, and any claim that is not supported by the notes. Rewrite weak sections in plain language a VA can follow. List every change you made.

[PASTE BRIEF + NOTES]</pre>
        </div>
        <div class="banner">Use the <a href="#builder">workflow builder</a> to generate a multi-step prompt plan across Grok, ChatGPT, and Claude.</div>`
    },
    {
      id: 3,
      title: "Reports and team performance summaries",
      eyebrow: "See the week clearly",
      lede: "Turn messy notes and exports into a manager-ready summary: wins, misses, risks, and next actions.",
      html: `
        <div class="grid2">
          <div class="card"><h3>What a good summary includes</h3>
            <ul class="list"><li>Volume: jobs completed, replies sent, tickets closed</li><li>Quality: re-cleans, complaints, review score changes</li><li>People: who needs support, who can take more work</li><li>Next week: 3 priorities, not 15</li></ul></div>
          <div class="card"><h3>Tool chain</h3>
            <ul class="list"><li>ChatGPT: clean the export and build the table</li><li>Claude: write the narrative a client or owner can read</li><li>Grok: only if you need a current external benchmark</li></ul></div>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><h3>Weekly performance prompt</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">You are a team lead for Create & Reach supporting US cleaning businesses. Using only the numbers and notes below, write a weekly performance summary: 1) headline, 2) table of KPIs, 3) wins, 4) misses, 5) risks, 6) three priorities for next week. Do not invent metrics. Flag any missing number as [NEED DATA].

[PASTE EXPORT OR NOTES]</pre>
        </div>`
    },
    {
      id: 4,
      title: "Schedules and shift planning",
      eyebrow: "Cover the week",
      lede: "AI can propose a cleaner, fairer schedule. You still confirm availability, travel time, and client constraints in the real system.",
      html: `
        <div class="card" data-copy-host>
          <div class="row between"><h3>Shift plan prompt</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">Act as a scheduling lead for Maple Home Services. Using the availability and job list below, propose a weekly shift plan. Group jobs by cleaner, flag overtime risk, travel gaps, and any job with no owner. Output a table: Day | Cleaner | Job ID | Start | Notes. Do not use full addresses or access codes.

[PASTE AVAILABILITY + JOB IDS]</pre>
        </div>
        <div class="grid2">
          <div class="card"><h3>Ask ChatGPT to</h3><ul class="list"><li>Sort and group the raw export</li><li>Find overlaps and uncovered jobs</li><li>Draft reminder messages for the team</li></ul></div>
          <div class="card"><h3>Ask Claude to</h3><ul class="list"><li>Turn the plan into a readable brief</li><li>Check the plan against the written scheduling SOP</li><li>Rewrite confusing instructions</li></ul></div>
        </div>
        <div class="reminder">Never paste gate codes, alarm codes, or full customer addresses into any of the three tools.</div>`
    },
    {
      id: 5,
      title: "QA reviews of VA work",
      eyebrow: "Coach, don't just correct",
      lede: "Use AI to review a VA draft against a checklist, then give specific coaching. You remain the quality owner.",
      html: `
        <div class="card" data-copy-host>
          <div class="row between"><h3>QA review prompt</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">You are a QA reviewer for a VA team supporting US cleaning companies. Review the draft below against this checklist: answered every customer question, dates/times present, price matches [PRICE], warm US-English, no unapproved promises, no private data. Return: score out of 6, issues found, a corrected draft, and one coaching note for the VA.

[PASTE VA DRAFT]</pre>
        </div>
        <div class="grid3">
          <div class="card"><h3>ChatGPT</h3><p class="muted" style="margin-top:8px">Score the draft against a fixed checklist and produce a table of issues.</p></div>
          <div class="card"><h3>Claude</h3><p class="muted" style="margin-top:8px">Rewrite the customer-facing version in a calmer, more natural voice.</p></div>
          <div class="card"><h3>You</h3><p class="muted" style="margin-top:8px">Decide the coaching note and whether the message can go out.</p></div>
        </div>`
    },
    {
      id: 6,
      title: "Writing and updating SOPs",
      eyebrow: "Make the work repeatable",
      lede: "Claude is a strong home for SOP writing. ChatGPT can turn the SOP into a checklist. Grok is only needed if a public rule or tool changed.",
      html: `
        <div class="card" data-copy-host>
          <div class="row between"><h3>New SOP prompt</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">Write an SOP for [TASK] used by VAs supporting a US cleaning company. Include purpose, when to use it, tools, numbered steps, quality checks, privacy rules, and common mistakes. Plain language. Do not include real client names, addresses, or codes.</pre>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><h3>SOP update prompt</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">Compare the current SOP and the change notes below. Produce: 1) a list of what changed, 2) the updated SOP, 3) a 5-bullet briefing for the VA team. Keep placeholders for private details.

[PASTE CURRENT SOP]
[PASTE CHANGE NOTES]</pre>
        </div>`
    },
    {
      id: 7,
      title: "Email and client communication",
      eyebrow: "Manager-level messages",
      lede: "Leads write escalations, expectation-setting notes, and client updates. Keep the tone calm, specific, and approved.",
      html: `
        <div class="card" data-copy-host>
          <div class="row between"><h3>Client escalation update</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">You are the account lead for Create & Reach. Write an email to a cleaning-business client about [ISSUE]. Acknowledge the impact, state what we know, what we are doing, and when we will update them again ([TIME]). Do not blame a VA by name. Do not promise a refund or credit unless [APPROVED REMEDY] is filled in. Warm, professional US-English, under 160 words, subject line + body.</pre>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><h3>Internal team note</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">Turn these manager notes into a short internal update for the VA team: what happened, what to do today, what not to do, and who to ask. Bullet points, plain language, no private customer data.

[PASTE NOTES]</pre>
        </div>`
    },
    {
      id: 8,
      title: "Meeting notes to action items",
      eyebrow: "Leave with owners",
      lede: "A meeting is only useful if decisions, owners, and dates are clear. AI can extract that — you confirm it.",
      html: `
        <div class="card" data-copy-host>
          <div class="row between"><h3>Notes → actions</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">Read these meeting notes. Return three sections: Decisions, Action items (owner + due date), and Open questions. If an owner or date is missing, write [UNASSIGNED] or [NO DATE]. Do not invent commitments.

[PASTE NOTES]</pre>
        </div>
        <div class="flow">
          <div class="st">Raw notes</div><div class="ar">→</div>
          <div class="st">ChatGPT extracts the table</div><div class="ar">→</div>
          <div class="st">Claude tightens the recap email</div><div class="ar">→</div>
          <div class="st h">Lead confirms owners</div>
        </div>`
    },
    {
      id: 9,
      title: "Working with AI agents and assistants",
      eyebrow: "Stay in control",
      lede: "Agents and saved assistants can repeat a workflow. They still need a clear job, limited access, and a human approval step.",
      html: `
        <div class="grid2">
          <div class="card"><h3>Safe uses</h3>
            <ul class="list"><li>A saved assistant that drafts weekly summaries from a pasted export</li><li>A checklist agent that scores a VA reply against your QA rubric</li><li>A project workspace that holds approved SOPs and tone notes</li></ul></div>
          <div class="card"><h3>Unsafe uses</h3>
            <ul class="list"><li>Giving an agent passwords, payment access, or lockbox codes</li><li>Letting an agent send client messages with no review</li><li>Mixing two clients' files in one workspace</li></ul></div>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><h3>Assistant brief</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">You are an internal assistant for a VA team lead. Your job is to draft, organize, and flag issues. You never send messages, never invent prices, and never request passwords or access codes. Always end with: "Human review required."</pre>
        </div>
        <div class="reminder">Treat every agent output as a draft. The lead or VA still owns the send.</div>`
    },
    {
      id: 10,
      title: "Capstone workflow",
      eyebrow: "Put the chain together",
      lede: "Run one management task through Grok, ChatGPT, and Claude, then review the result with the 5-minute timer.",
      html: `
        <div class="card">
          <h3>Capstone brief</h3>
          <p class="muted" style="margin-top:8px;line-height:1.55">Scenario: BrightPath Cleaning asked for a weekly ops recap after two late arrivals and one missed-spot complaint. You need a client-safe update and an internal coaching note.</p>
          <ol class="list" style="margin-top:12px">
            <li>Use Grok only if you need a current public detail; otherwise skip live research.</li>
            <li>Use ChatGPT to turn the facts into a structured recap table.</li>
            <li>Use Claude to write the client email and the internal SOP reminder.</li>
            <li>Review names, times, and approved remedies yourself.</li>
          </ol>
        </div>
        <div class="card timer" id="timer">
          <div class="tag" style="color:var(--cyan)">Capstone timer</div>
          <div class="ringwrap"><svg width="220" height="220" viewBox="0 0 270 270"><defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7931E"/><stop offset="1" stop-color="#E4396E"/></linearGradient></defs><circle class="track" cx="135" cy="135" r="118" fill="none" stroke-width="12"/><circle class="prog" id="ring" cx="135" cy="135" r="118" fill="none" stroke-width="12"/></svg>
            <div class="time"><div class="big" id="tDisplay">5:00</div><div class="lab" id="tLabel">Ready</div></div></div>
          <div class="tctrl"><button class="go" id="tStart">▶ Start</button><button id="tPause">❚❚ Pause</button><button id="tReset">↺ Reset</button></div>
        </div>
        <div class="card">
          <h3>Capstone checklist</h3>
          <div class="checklist" id="capChecks" style="margin-top:12px">
            <button class="chk"><span class="box">✓</span>I chose which tool to open first and why</button>
            <button class="chk"><span class="box">✓</span>I chained at least two tools</button>
            <button class="chk"><span class="box">✓</span>I kept private details out of every prompt</button>
            <button class="chk"><span class="box">✓</span>I reviewed the final client and internal drafts</button>
          </div>
        </div>`
    }
  ],
  quizzes: {
    1: [
      { q: "Which tool should you open first for a live, current-info check?", a: ["Grok", "A blank spreadsheet", "Only email", "A password manager"], c: 0, why: "Grok is the research starting point when timing matters." },
      { q: "Which tool is the usual first stop for a structured weekly table?", a: ["ChatGPT", "A public review", "Only Grok", "A lockbox note"], c: 0, why: "ChatGPT is strong at structured drafts and tables." },
      { q: "Which tool is the usual first stop for SOP writing and long review?", a: ["Claude", "SMS only", "A social caption", "Voice notes only"], c: 0, why: "Claude is strong at long documents and careful writing." }
    ],
    2: [
      { q: "A practical three-tool chain is:", a: ["Grok research → ChatGPT draft → Claude review", "Send first, research later", "One tool for everything with no review", "Paste codes into all three"], c: 0, why: "Each tool has a job, then a human approves." },
      { q: "After Grok returns live notes, you should:", a: ["Treat every claim as policy", "Copy verified facts forward and flag uncertainty", "Skip the draft step", "Publish immediately"], c: 1, why: "Live answers still need a source check." },
      { q: "Who approves the final send?", a: ["The chain of tools", "The human lead or VA", "The first draft", "An agent with no review"], c: 1, why: "Human review stays last." }
    ],
    3: [
      { q: "A weekly summary should include:", a: ["Invented KPIs if data is missing", "Wins, misses, risks, and next priorities from real notes", "Customer gate codes", "Only compliments"], c: 1, why: "Missing numbers should be flagged, not invented." },
      { q: "If a metric is missing, write:", a: ["A guessed number", "[NEED DATA]", "Zero", "A customer address"], c: 1, why: "Placeholders keep the report honest." },
      { q: "Claude is useful in reporting when you need:", a: ["A readable narrative after the table exists", "A lockbox code", "To skip the numbers", "To send the report automatically"], c: 0, why: "Claude can turn a checked table into clear prose." }
    ],
    4: [
      { q: "A shift-plan prompt should use:", a: ["Full addresses and alarm codes", "Job IDs and availability", "Customer passwords", "Payment cards"], c: 1, why: "IDs are enough to plan the week." },
      { q: "AI can propose a schedule, but you must still:", a: ["Confirm it in the real scheduling system", "Send it unread", "Ignore overtime flags", "Share codes with the model"], c: 0, why: "The live calendar is the source of truth." },
      { q: "Claude can help scheduling by:", a: ["Checking the plan against the written SOP", "Storing gate codes", "Replacing the calendar", "Approving overtime alone"], c: 0, why: "SOP review is a document task." }
    ],
    5: [
      { q: "A QA prompt should return:", a: ["Only a rewritten draft", "Score, issues, corrected draft, and a coaching note", "The VA's password", "A public complaint"], c: 1, why: "Leads need both quality and coaching." },
      { q: "Who decides if the message can go out?", a: ["The QA prompt", "The lead", "The first model that answers", "The customer chatbot"], c: 1, why: "Quality ownership stays with the lead." },
      { q: "QA should check for:", a: ["Unapproved promises and private data", "Whether the font is trendy", "Whether Grok was used", "Whether the draft is long"], c: 0, why: "Safety and accuracy matter more than style alone." }
    ],
    6: [
      { q: "An SOP should include:", a: ["Purpose, steps, quality checks, and privacy rules", "Real client addresses", "Staff passwords", "Only a title"], c: 0, why: "A usable SOP is complete and safe." },
      { q: "When updating an SOP, ask for:", a: ["What changed, the new SOP, and a team briefing", "A shorter password", "A public post", "No version notes"], c: 0, why: "Teams need the change, not just a new file." },
      { q: "Grok belongs in SOP work when:", a: ["A public rule or tool may have changed", "You need to store codes", "You want to skip review", "You are naming a client"], c: 0, why: "Live research is only for current external facts." }
    ],
    7: [
      { q: "A client escalation email should:", a: ["Blame a VA by name", "State impact, action, and the next update time", "Promise a refund automatically", "Include the customer's full address"], c: 1, why: "Clients need a calm, specific update." },
      { q: "Internal team notes should:", a: ["Include private customer data", "Say what to do, what not to do, and who to ask", "Be vague", "Skip the owner"], c: 1, why: "The team needs clear next steps." },
      { q: "Approved remedies belong:", a: ["Only if the placeholder is filled with a real approved option", "In every apology", "In a public review", "In the subject line as a guess"], c: 0, why: "Do not invent credits or refunds." }
    ],
    8: [
      { q: "Meeting extraction should produce:", a: ["Decisions, action items, and open questions", "A new password", "A social caption only", "Unrelated research"], c: 0, why: "Those three sections make notes usable." },
      { q: "If an owner is missing, write:", a: ["A guessed name", "[UNASSIGNED]", "The client's name", "Nothing"], c: 1, why: "Do not invent commitments." },
      { q: "After AI extracts actions, the lead should:", a: ["Confirm owners and dates", "Send without reading", "Delete the notes", "Post them publicly"], c: 0, why: "The recap is a draft until confirmed." }
    ],
    9: [
      { q: "An internal assistant should never:", a: ["Draft a summary", "Flag issues", "Send client messages with no review", "Organize notes"], c: 2, why: "Sending stays a human action." },
      { q: "Do not give an agent:", a: ["A public FAQ", "Passwords or lockbox codes", "A checklist", "A tone note"], c: 1, why: "Access secrets stay out of AI tools." },
      { q: "Every agent output is:", a: ["Final", "A draft that needs human review", "Ready to publish", "A legal approval"], c: 1, why: "The lead or VA owns the send." }
    ],
    10: [
      { q: "The capstone asks you to:", a: ["Use one tool and skip review", "Chain tools, protect private details, and review both drafts", "Paste a gate code", "Invent a refund"], c: 1, why: "The workflow is the skill." },
      { q: "If live research is not needed, you should:", a: ["Use Grok anyway", "Skip Grok and start with the facts you already have", "Wait for a new tool", "Ask the customer to write the SOP"], c: 1, why: "Open the tool that matches the first real step." },
      { q: "The final step is always:", a: ["Human review of the client and internal drafts", "Auto-send", "Delete the checklist", "Share the raw notes publicly"], c: 0, why: "Review closes the workflow." }
    ]
  },
  library: [
    { cat: "Research", title: "Grok current-info scan", prompt: "Find current, publicly available guidance on [TOPIC] that a US cleaning-company manager should know this month. List 5 bullet facts with the source name. Flag anything uncertain. Do not invent statistics." },
    { cat: "Reports", title: "Weekly performance summary", prompt: "You are a team lead for Create & Reach supporting US cleaning businesses. Using only the numbers and notes below, write a weekly performance summary: headline, KPI table, wins, misses, risks, and three priorities. Do not invent metrics. Flag missing numbers as [NEED DATA].\n\n[PASTE EXPORT OR NOTES]" },
    { cat: "Reports", title: "Client-ready recap", prompt: "Turn this internal weekly summary into a client-ready recap for [CLIENT COMPANY]. Keep it calm and specific. Remove internal coaching notes. Do not include VA personal details or customer private data. Under 180 words." },
    { cat: "Schedules", title: "Weekly shift plan", prompt: "Act as a scheduling lead for Maple Home Services. Using the availability and job list below, propose a weekly shift plan. Flag overtime risk, travel gaps, and uncovered jobs. Table: Day | Cleaner | Job ID | Start | Notes. Do not use full addresses or access codes.\n\n[PASTE AVAILABILITY + JOB IDS]" },
    { cat: "QA", title: "VA draft QA", prompt: "You are a QA reviewer for a VA team supporting US cleaning companies. Review the draft below against this checklist: answered every customer question, dates/times present, price matches [PRICE], warm US-English, no unapproved promises, no private data. Return: score out of 6, issues found, a corrected draft, and one coaching note.\n\n[PASTE VA DRAFT]" },
    { cat: "SOPs", title: "Write a new SOP", prompt: "Write an SOP for [TASK] used by VAs supporting a US cleaning company. Include purpose, when to use it, tools, numbered steps, quality checks, privacy rules, and common mistakes. Plain language. Do not include real client names, addresses, or codes." },
    { cat: "SOPs", title: "Update an SOP", prompt: "Compare the current SOP and the change notes below. Produce: 1) what changed, 2) the updated SOP, 3) a 5-bullet briefing for the VA team. Keep placeholders for private details.\n\n[PASTE CURRENT SOP]\n[PASTE CHANGE NOTES]" },
    { cat: "Email", title: "Client escalation", prompt: "You are the account lead for Create & Reach. Write an email to a cleaning-business client about [ISSUE]. Acknowledge the impact, state what we know, what we are doing, and when we will update them again ([TIME]). Do not blame a VA by name. Do not promise a refund unless [APPROVED REMEDY] is filled in. Under 160 words, subject line + body." },
    { cat: "Email", title: "Internal team update", prompt: "Turn these manager notes into a short internal update for the VA team: what happened, what to do today, what not to do, and who to ask. Bullet points, plain language, no private customer data.\n\n[PASTE NOTES]" },
    { cat: "Meetings", title: "Notes to actions", prompt: "Read these meeting notes. Return three sections: Decisions, Action items (owner + due date), and Open questions. If an owner or date is missing, write [UNASSIGNED] or [NO DATE]. Do not invent commitments.\n\n[PASTE NOTES]" },
    { cat: "Meetings", title: "Recap email", prompt: "Write a short recap email from these confirmed action items. Group by owner. Ask anyone with a missing date to reply today. Professional US-English, bullets, no private customer data.\n\n[PASTE CONFIRMED ACTIONS]" },
    { cat: "Agents", title: "Assistant ground rules", prompt: "You are an internal assistant for a VA team lead. Your job is to draft, organize, and flag issues. You never send messages, never invent prices, and never request passwords or access codes. Always end with: Human review required." },
    { cat: "Workflow", title: "Three-tool brief", prompt: "Create a 3-step workflow for [MANAGEMENT TASK]: Step 1 Grok if current info is needed, Step 2 ChatGPT for the structured draft, Step 3 Claude for review and SOP language. Include the exact prompt for each step and a final human checklist." }
  ]
};

window.TRACK_A = {
  id: "a",
  name: "VA Prompting Track",
  short: "Track A",
  tools: ["gpt", "cl"],
  modules: [
    {
      id: 1,
      title: "Why prompting matters",
      eyebrow: "The mindset",
      lede: "AI isn't only about working faster. Used well, it raises the quality of everything you send a client's customers.",
      html: `
        <div class="grid2">
          <div class="card" style="--c:var(--em)"><div class="tag" style="color:var(--em)">Efficiency · Speed</div><h3>Cut the busywork</h3>
            <ul class="list"><li>Get a solid first draft of emails and SMS instead of a blank page</li><li>Reformat messy notes, job lists, and spreadsheets in one pass</li><li>Reuse saved prompts for the tasks you repeat every day</li></ul></div>
          <div class="card" style="--c:var(--cyan)"><div class="tag" style="color:var(--cyan)">Effectiveness · Quality</div><h3>Raise the standard</h3>
            <ul class="list"><li>Natural, warm US-English that sounds like a real local office</li><li>Catch missing dates, times, prices, and unanswered questions</li><li>Stay consistent with each cleaning company's brand voice</li></ul></div>
        </div>
        <div class="grid3">
          <div class="card"><span class="q" style="font-family:var(--head);font-size:22px;color:var(--amber)">?</span> "Did I answer every question the customer asked?"</div>
          <div class="card"><span class="q" style="font-family:var(--head);font-size:22px;color:var(--amber)">?</span> "Are the date, time, and service clearly stated?"</div>
          <div class="card"><span class="q" style="font-family:var(--head);font-size:22px;color:var(--amber)">?</span> "Does this sound friendly — not robotic or stiff?"</div>
        </div>
        <div class="banner"><span style="font-size:28px">✦</span><div><b>The real win:</b> customers get replies that are fast, sound right, <i>and</i> are right — and you stay the final reviewer on every message.</div></div>
        <div class="card"><h3>What a prompt actually does</h3>
          <p class="muted" style="margin-top:8px;line-height:1.55">ChatGPT and Claude do not know your client, the quote, or the brand voice unless you tell them. A vague prompt produces a vague draft. A clear prompt gives you a usable first version you can check and send.</p>
          <ul class="list" style="margin-top:12px"><li>You stay the owner of prices, dates, and promises</li><li>Placeholders keep private details out of the chat</li><li>Saved prompts turn a 10-minute blank page into a 2-minute review</li></ul>
        </div>`
    },
    {
      id: 2,
      title: "Anatomy of a great prompt",
      eyebrow: "Prompting",
      lede: "Use five parts every time: Role, Context, Task, Format, and Constraints. The original 4-part formula still applies — Constraints is the safety upgrade.",
      html: `
        <div class="formula">
          <div class="fpart c-role"><span class="l">R</span><div><h4>Role</h4><p>Who the AI should act as — e.g., the friendly office assistant of a US cleaning company.</p></div></div>
          <div class="fpart c-ctx"><span class="l">C</span><div><h4>Context</h4><p>The facts: customer, home or site, service type, what's already happened.</p></div></div>
          <div class="fpart c-task"><span class="l">T</span><div><h4>Task</h4><p>Exactly what to produce and the points it must include.</p></div></div>
          <div class="fpart c-fmt"><span class="l">F</span><div><h4>Format</h4><p>Length, tone, structure, channel (email, SMS), and the call to action.</p></div></div>
          <div class="fpart c-con" style="grid-column:1/-1"><span class="l">K</span><div><h4>Constraints</h4><p>What it must not do: invent prices, promise refunds, include real addresses, or skip a human check.</p></div></div>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><div class="tag" style="color:var(--em)">Worked example · 5-part prompt</div><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">You are the friendly, professional office assistant for BrightPath Cleaning, a residential cleaning company in Austin, Texas.
A homeowner, Sarah, asked for a deep-clean quote for her 3-bed, 2-bath home. We sent a quote of [PRICE] three days ago with no reply yet. She has a dog and wants the clean done before family visits next weekend.
Write a warm follow-up email that reminds her of the quote, mentions we're pet-friendly, offers two open time slots ([SLOT 1], [SLOT 2]), and invites questions — no pressure.
Natural US-English, under 120 words, subject line + body, end with one clear call to action to reply or book.
Do not invent a discount. Use placeholders for price and times. Do not include a full address or phone number.</pre>
          <div class="row" style="margin-top:12px" id="exOpen"></div>
        </div>
        <div class="banner">Try the <a href="#builder">Prompt builder</a> to assemble these five parts, then run the rule-based checker on your own draft.</div>`
    },
    {
      id: 3,
      title: "ChatGPT vs Claude",
      eyebrow: "Pick the right tool",
      lede: "Both tools can do most VA tasks. This module helps you choose a starting point — ChatGPT or Claude only.",
      html: `
        <div class="tools2">
          <div class="card tool gpt" id="tGPT"><div class="top"><div class="badge">G</div><div><h3>ChatGPT</h3><div class="muted" style="font-size:15px">The versatile all-rounder</div></div><span class="pill rec">✓ Open this</span></div>
            <ul class="list"><li>Spreadsheet &amp; CSV analysis, cleanup, and quick summaries</li><li>Image generation and Voice Mode for brainstorming on the go</li><li>Projects, Memory &amp; Custom Instructions for repeat workflows</li></ul></div>
          <div class="card tool cl" id="tCL"><div class="top"><div class="badge">C</div><div><h3>Claude</h3><div class="muted" style="font-size:15px">The careful writer &amp; long-doc reader</div></div><span class="pill rec">✓ Open this</span></div>
            <ul class="list"><li>Nuanced, natural tone for delicate customer messages</li><li>Reading long call notes, contracts, and SOP documents</li><li>Artifacts &amp; Styles for clean checklists and on-brand writing</li></ul></div>
        </div>
        <div class="card selector">
          <div class="row between"><h3 style="font-size:19px">Interactive: pick a daily VA task →</h3><span class="muted" style="font-size:14px">Both tools can do most tasks — this is your best starting point.</span></div>
          <div class="tasks" id="tasks">
            <button class="task" data-t="0">🗂️ Clean up a messy schedule CSV</button>
            <button class="task" data-t="1">💬 Draft a delicate complaint reply</button>
            <button class="task" data-t="2">📋 Build an SOP from call notes</button>
            <button class="task" data-t="3">🎙️ Quick image / voice brainstorm</button>
            <button class="task" data-t="4">📄 Review a long service agreement</button>
            <button class="task" data-t="5">🧮 Compare two pricing sheets</button>
          </div>
          <div class="why" id="why"><div><div class="k">Open</div><div class="open muted">Choose a task</div></div><div><div class="k">Why</div><p class="muted">Click any task above to see which tool to open first.</p></div><div><div class="k">Pro tip</div><p class="muted">—</p></div></div>
        </div>
        <div class="card s9" style="--fc:var(--gpt)">
          <h3>ChatGPT power features most VAs miss</h3>
          <p class="note" style="margin:8px 0 12px">Feature names and availability vary by plan and change often — check what your workspace includes.</p>
          <div class="feats" id="gptFeats"></div>
          <div class="detail" id="gptDetail" style="margin-top:12px"></div>
        </div>
        <div class="card s10" style="--fc:var(--claude)">
          <h3>Claude power features most VAs miss</h3>
          <p class="note" style="margin:8px 0 12px">Feature names and availability vary by plan and change often — check what your workspace includes.</p>
          <div class="feats" id="clFeats"></div>
          <div class="detail" id="clDetail" style="margin-top:12px"></div>
        </div>`
    },
    {
      id: 4,
      title: "Prompt makeovers",
      eyebrow: "Before / after",
      lede: "Toggle a weak prompt into a strong one, then practice rewriting two more VA prompts yourself.",
      html: `
        <div class="card ba">
          <div class="row between"><div class="toggle" id="baToggle"><span class="knob"></span><button class="on" data-v="before">✕ Before</button><button data-v="after">✓ After</button></div><span class="muted" style="font-size:15px">Residential quote follow-up</span></div>
          <div class="prompt" id="baPrompt"></div>
          <div class="verdict" id="baVerdict"></div>
        </div>
        <div class="card makeover">
          <h3>Exercise 1 · Complaint reply</h3>
          <p class="muted">Weak prompt: <span class="mono">Write a reply to an unhappy customer.</span></p>
          <label class="fld">Your makeover<textarea id="mk1" placeholder="Rewrite using Role, Context, Task, Format, Constraints"></textarea></label>
          <button class="btn" data-check="mk1">Check my prompt</button>
          <div id="mk1out"></div>
        </div>
        <div class="card makeover">
          <h3>Exercise 2 · Schedule SMS</h3>
          <p class="muted">Weak prompt: <span class="mono">Tell the customer we need to reschedule.</span></p>
          <label class="fld">Your makeover<textarea id="mk2" placeholder="Include placeholders for day, time, and reason"></textarea></label>
          <button class="btn" data-check="mk2">Check my prompt</button>
          <div id="mk2out"></div>
        </div>`
    },
    {
      id: 5,
      title: "Cleaning-business scenarios",
      eyebrow: "Daily VA work",
      lede: "Client emails, booking replies, complaints, quotes, schedules, social posts, SOPs, and reviews — with copy-ready prompts.",
      html: `
        <div class="card">
          <h3>Leads, quotes &amp; booking follow-ups</h3>
          <p class="muted" style="margin:8px 0 12px">Turn raw inquiry details into warm, natural US-English replies — then check every price and date before sending.</p>
          <div class="tabs" id="leadTabs"></div>
          <div class="tabpanel" id="leadPanel" style="margin-top:14px"></div>
        </div>
        <div class="grid2">
          <div class="card" data-copy-host><div class="row between"><div class="row"><span class="icon">📅</span><h3>Organize the daily job list</h3></div><button class="copy">📋 Copy Prompt</button></div>
            <pre class="prompt">Act as a dispatcher for a US residential cleaning company. Below is today's raw job list. Sort it by start time, group jobs by cleaner, and flag any overlaps, missing addresses, or missing service types. Output a clean table: Time | Cleaner | Job ID | Service | Notes.

[PASTE JOB LIST — use job IDs, not full addresses]</pre></div>
          <div class="card" data-copy-host><div class="row between"><div class="row"><span class="icon">🔁</span><h3>Reschedule message</h3></div><button class="copy">📋 Copy Prompt</button></div>
            <pre class="prompt">You're the scheduling coordinator for Maple Home Services. Write a short, apologetic SMS to [FIRST NAME] moving their [SERVICE] from [OLD DAY/TIME] to [NEW DAY/TIME] because [REASON]. Warm US-English, under 300 characters, ask them to reply YES to confirm or suggest another time.</pre></div>
          <div class="card" data-copy-host><div class="row between"><div class="row"><span class="icon">⏰</span><h3>Cleaner shift reminders</h3></div><button class="copy">📋 Copy Prompt</button></div>
            <pre class="prompt">Write friendly next-day shift reminders for each cleaner below. Include start time, job ID, service type, and any special notes (pets, supplies, parking). One SMS per cleaner, upbeat and clear, under 250 characters each.

[PASTE CLEANER + JOB LIST]</pre></div>
          <div class="card" data-copy-host><div class="row between"><div class="row"><span class="icon">🧽</span><h3>Recurring service update</h3></div><button class="copy">📋 Copy Prompt</button></div>
            <pre class="prompt">Draft an email to recurring customers of BrightPath Cleaning about [CHANGE — e.g., holiday schedule]. Explain what's changing, which dates are affected, and what they need to do (if anything). Friendly, concise, US-English, with a clear subject line and bullet points.</pre></div>
        </div>
        <div class="card" style="--c:var(--amber)"><span class="icon" style="background:rgba(251,191,36,.12);border-color:rgba(251,191,36,.4)">🛡️</span><h3 style="margin-top:10px">Copy-paste error guard</h3>
          <p class="muted" style="font-size:15px;line-height:1.5;margin:8px 0">AI reorganizes text — it can still misread a time or swap a name. Before anything goes out:</p>
          <ul class="list"><li>Match every date &amp; time to the scheduling software</li><li>Confirm the right cleaner is on the right job</li><li>Use job IDs or placeholders — not gate codes or full addresses</li><li>Ask the AI: "List anything that looks missing or conflicting."</li></ul></div>
        <div>
          <h3 style="margin-bottom:10px">Customer service, complaints &amp; reviews</h3>
          <p class="lede" style="margin-bottom:14px">Stay calm, professional, and human — AI helps you find the right words fast; you decide what's promised.</p>
          <div class="scen-wrap">
            <div class="scen" id="scenList"></div>
            <div class="card" id="scenMsg"></div>
            <div class="card" id="scenPrompt" data-copy-host></div>
          </div>
        </div>
        <div class="grid2">
          <div class="card" data-copy-host><span class="icon">📞</span><h3 style="margin-top:10px">Client call → checklist</h3><div class="muted" style="margin:6px 0">Call notes → <b>Action checklist</b></div>
            <pre class="prompt">Turn these call notes from my cleaning-business client into a checklist of action items. Mark each with owner and due date if mentioned, and list any open questions I should confirm.

[PASTE NOTES]</pre><button class="copy">📋 Copy Prompt</button></div>
          <div class="card" data-copy-host><span class="icon">💵</span><h3 style="margin-top:10px">Overdue invoice reminder</h3><div class="muted" style="margin:6px 0">Invoice facts → <b>Polite reminder</b></div>
            <pre class="prompt">Write a polite, friendly reminder for invoice [#] of [AMOUNT] for [SERVICE] on [DATE], now [X] days past due. Assume it's an oversight, offer help, include how to pay via [PAYMENT LINK/METHOD]. Under 120 words.</pre><button class="copy">📋 Copy Prompt</button></div>
          <div class="card" data-copy-host><span class="icon">📊</span><h3 style="margin-top:10px">Spreadsheet cleanup</h3><div class="muted" style="margin:6px 0">Messy sheet → <b>Clean columns</b></div>
            <pre class="prompt">Clean up this customer/service list: standardize names to Title Case, phone numbers to (555) 555-5555, dates to MM/DD/YYYY, remove duplicates, and list every row you changed or couldn't fix.

[ATTACH FILE]</pre><button class="copy">📋 Copy Prompt</button></div>
          <div class="card" data-copy-host><span class="icon">📘</span><h3 style="margin-top:10px">Repeatable cleaning SOP</h3><div class="muted" style="margin:6px 0">Walkthrough → <b>Step-by-step SOP</b></div>
            <pre class="prompt">Write an SOP for [TASK — e.g., move-out deep clean] for a US cleaning company. Include purpose, supplies, numbered steps by room, quality checks, and common mistakes. Plain language a new cleaner can follow.</pre><button class="copy">📋 Copy Prompt</button></div>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><h3>Social post draft</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">You are the social media assistant for BrightPath Cleaning. Write 3 short Facebook/Instagram captions for a spring-cleaning offer. Warm US-English, no invented prices, include a call to request a quote. Keep each caption under 40 words and add 3 simple hashtags.</pre>
        </div>
        <div class="flow">
          <div class="st">📥 Raw input</div><div class="ar">→</div>
          <div class="st">✨ AI draft</div><div class="ar">→</div>
          <div class="st h">👀 VA review: amounts, dates, names</div><div class="ar">→</div>
          <div class="st">✅ Send / save to SOP library</div>
        </div>`
    },
    {
      id: 6,
      title: "Iterating and follow-up prompts",
      eyebrow: "Refine the draft",
      lede: "The first answer is a draft. Follow-up prompts help you fix tone, length, missing details, and brand voice without starting over.",
      html: `
        <div class="grid2">
          <div class="card"><h3>Useful follow-ups</h3>
            <ul class="list"><li>“Make this warmer and shorter. Keep every date and price.”</li><li>“List any customer question you did not answer.”</li><li>“Rewrite as an SMS under 250 characters.”</li><li>“Flag anything that sounds like a promise we did not approve.”</li></ul></div>
          <div class="card"><h3>A simple loop</h3>
            <ul class="list"><li>1. Run the 5-part prompt</li><li>2. Read the draft like an editor</li><li>3. Ask for one specific change</li><li>4. Check facts in the real system</li><li>5. Save the improved prompt</li></ul></div>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><div class="tag" style="color:var(--em)">Follow-up prompt</div><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">Keep the same facts. Make the draft friendlier and more natural US-English. Shorten it to under 120 words. Do not add discounts, refunds, or times that were not in my original prompt. End with one clear next step.</pre>
        </div>
        <div class="reminder">⚠️ If the AI changes a price, date, or name during a rewrite, restore the original fact before you send.</div>`
    },
    {
      id: 7,
      title: "Using files, docs, and data",
      eyebrow: "Work with real inputs",
      lede: "Upload or paste the source material, then ask for a structured output you can check against the original file.",
      html: `
        <div class="grid3">
          <div class="card"><h3>Spreadsheets</h3><p class="muted" style="margin-top:8px;line-height:1.5">ChatGPT is a strong first stop for CSV cleanup, duplicate finding, and comparing two pricing sheets. Verify every number it reports.</p></div>
          <div class="card"><h3>Long documents</h3><p class="muted" style="margin-top:8px;line-height:1.5">Claude is a strong first stop for call transcripts, service agreements, and multi-page SOPs. Ask for decisions, to-dos, and open questions.</p></div>
          <div class="card"><h3>Safe inputs</h3><p class="muted" style="margin-top:8px;line-height:1.5">Remove gate codes, full addresses, payment details, and logins before you upload. Use job IDs and placeholders.</p></div>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><h3>File review prompt</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">Read the attached file. Summarize the key facts in bullets, list anything missing or conflicting, and do not guess values that are not in the file. Use placeholders if a private detail appears.</pre>
        </div>
        <div class="card" data-copy-host>
          <div class="row between"><h3>Compare two sheets</h3><button class="copy">📋 Copy Prompt</button></div>
          <pre class="prompt">Compare these two pricing sheets. List every service whose price or inclusion changed. Return a table: Service | Old | New | Notes. Flag any row you could not match. Do not invent prices.</pre>
        </div>`
    },
    {
      id: 8,
      title: "Templates and reusable prompts",
      eyebrow: "Build your library",
      lede: "The fastest VA workflow starts from a saved prompt, not a blank box. Keep one library and add each client's tone notes.",
      html: `
        <div class="card">
          <div class="row between"><h3>Prompt library starter</h3><span class="mono muted" id="libCount">0/6</span></div>
          <div class="libprog" style="margin:10px 0 12px"><i id="libBar"></i></div>
          <div class="checklist" id="libChecks">
            <button class="chk"><span class="box">✓</span>Create a doc or Project called "My VA Prompts"</button>
            <button class="chk"><span class="box">✓</span>Save a quote follow-up prompt</button>
            <button class="chk"><span class="box">✓</span>Save a reschedule SMS prompt</button>
            <button class="chk"><span class="box">✓</span>Save a complaint-reply prompt</button>
            <button class="chk"><span class="box">✓</span>Save a review-reply prompt</button>
            <button class="chk"><span class="box">✓</span>Add each client's tone notes</button>
          </div>
        </div>
        <div class="card">
          <h3>Template pattern</h3>
          <p class="muted" style="margin-top:8px;line-height:1.55">Write the stable parts once (role, tone, constraints). Leave amber placeholders for the details that change: [FIRST NAME], [PRICE], [DATE], [APPROVED FIX].</p>
        </div>
        <div class="banner">Open the <a href="#library">searchable prompt library</a> to copy cleaning-business and admin prompts into ChatGPT or Claude.</div>`
    },
    {
      id: 9,
      title: "Safety, privacy, and checking AI output",
      eyebrow: "Non-negotiables",
      lede: "Click any card to flip it. When in doubt, swap the detail for a placeholder like [ADDRESS].",
      html: `
        <div class="grid2">
          <div class="col safe"><h3>✓ Safe to use (with care)</h3><div class="flips">
            <button class="flip"><div class="in"><div class="f"><span class="ic">🧹</span><div><b>Generic job details</b><small>Service type, rooms, frequency, add-ons</small></div><span class="hint">flip ↻</span></div><div class="b"><span class="ic">💡</span><small>"3-bed, 2-bath, biweekly standard clean with inside-fridge add-on" — useful, no identity attached.</small></div></div></button>
            <button class="flip"><div class="in"><div class="f"><span class="ic">🙂</span><div><b>First names or placeholders</b><small>"Sarah" or [CUSTOMER NAME]</small></div><span class="hint">flip ↻</span></div><div class="b"><span class="ic">💡</span><small>Add the full name back in the CRM or email tool — not in the chat.</small></div></div></button>
            <button class="flip"><div class="in"><div class="f"><span class="ic">📝</span><div><b>Your own drafts</b><small>Messages you want polished or shortened</small></div><span class="hint">flip ↻</span></div><div class="b"><span class="ic">💡</span><small>Strip any private details first, then ask for a tone or clarity rewrite.</small></div></div></button>
            <button class="flip"><div class="in"><div class="f"><span class="ic">📚</span><div><b>Client-approved public info</b><small>Service menu, FAQ, published policies</small></div><span class="hint">flip ↻</span></div><div class="b"><span class="ic">💡</span><small>Only what the client already shares publicly or has approved for AI use.</small></div></div></button>
          </div></div>
          <div class="col never"><h3>✕ Never paste</h3><div class="flips">
            <button class="flip"><div class="in"><div class="f"><span class="ic">🔑</span><div><b>Passwords &amp; logins</b><small>CRM, email, booking software, portals</small></div><span class="hint">flip ↻</span></div><div class="b"><span class="ic">⛔</span><small>Never — not even "just to format it." Use the client's password manager.</small></div></div></button>
            <button class="flip"><div class="in"><div class="f"><span class="ic">💳</span><div><b>Payment cards &amp; bank info</b><small>Card numbers, CVV, account numbers</small></div><span class="hint">flip ↻</span></div><div class="b"><span class="ic">⛔</span><small>Write "[PAYMENT LINK]" and add the real link in the invoicing tool.</small></div></div></button>
            <button class="flip"><div class="in"><div class="f"><span class="ic">🚪</span><div><b>Gate, alarm &amp; lockbox codes</b><small>Any home or building access info</small></div><span class="hint">flip ↻</span></div><div class="b"><span class="ic">⛔</span><small>Access codes stay in the scheduling system's secure notes only.</small></div></div></button>
            <button class="flip"><div class="in"><div class="f"><span class="ic">🏠</span><div><b>Private addresses &amp; PII</b><small>Full addresses, phones, emails, DOB</small></div><span class="hint">flip ↻</span></div><div class="b"><span class="ic">⛔</span><small>Use job IDs and placeholders like [ADDRESS] or [PHONE].</small></div></div></button>
          </div></div>
        </div>
        <div class="card"><h3>Before you hit send</h3>
          <div class="checklist" id="sendChecks" style="margin-top:12px">
            <button class="chk"><span class="box">✓</span>Prices &amp; amounts match the quote or invoice</button>
            <button class="chk"><span class="box">✓</span>Dates, days &amp; times verified in the schedule</button>
            <button class="chk"><span class="box">✓</span>Names, services &amp; details are correct</button>
            <button class="chk"><span class="box">✓</span>Tone fits the client's brand — no AI filler</button>
            <button class="chk"><span class="box">✓</span>No promises (refunds, discounts) the client didn't approve</button>
          </div>
          <div class="status" id="sendStatus" style="margin-top:12px">Not ready — 0 / 5 checked</div>
        </div>`
    },
    {
      id: 10,
      title: "Capstone practice",
      eyebrow: "Make it stick",
      lede: "Use the 5-minute timer, pick a real task type, write a 5-part prompt, and review the result like an editor.",
      html: `
        <div class="grid2">
          <div class="card habit"><h3>Your daily 5-minute habit</h3>
            <div class="hstep"><span class="m">1</span><div><b>Scan today's tasks</b><small>Spot the one repetitive task to hand to AI first.</small></div></div>
            <div class="hstep"><span class="m">2</span><div><b>Grab a saved prompt</b><small>Start from your library, not a blank box.</small></div></div>
            <div class="hstep"><span class="m">3</span><div><b>Draft with AI</b><small>Add fresh context — placeholders for private details.</small></div></div>
            <div class="hstep"><span class="m">4</span><div><b>Review like an editor</b><small>Prices, dates, names, tone. You own the send.</small></div></div>
            <div class="hstep"><span class="m">5</span><div><b>Save what worked</b><small>Improve the prompt and save it back to your library.</small></div></div>
          </div>
          <div class="card timer" id="timer">
            <div class="tag" style="color:var(--cyan)">Live workshop timer</div>
            <div class="ringwrap"><svg width="220" height="220" viewBox="0 0 270 270"><defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#10b981"/><stop offset="1" stop-color="#67e8f9"/></linearGradient></defs><circle class="track" cx="135" cy="135" r="118" fill="none" stroke-width="12"/><circle class="prog" id="ring" cx="135" cy="135" r="118" fill="none" stroke-width="12"/></svg>
              <div class="time"><div class="big" id="tDisplay">5:00</div><div class="lab" id="tLabel">Ready</div></div></div>
            <div class="tctrl"><button class="go" id="tStart">▶ Start</button><button id="tPause">❚❚ Pause</button><button id="tReset">↺ Reset</button></div>
            <p class="muted" style="text-align:center;font-size:14px"><b style="color:var(--text)">Exercise:</b> Pick a real task type from your week, write a 5-part prompt with placeholders, run it in ChatGPT or Claude, and review the result.</p>
          </div>
        </div>
        <div class="card">
          <h3>Capstone checklist</h3>
          <div class="checklist" id="capChecks" style="margin-top:12px">
            <button class="chk"><span class="box">✓</span>I wrote a 5-part prompt with placeholders</button>
            <button class="chk"><span class="box">✓</span>I ran it in ChatGPT or Claude</button>
            <button class="chk"><span class="box">✓</span>I checked prices, dates, names, and tone</button>
            <button class="chk"><span class="box">✓</span>I saved the improved prompt to my library</button>
          </div>
        </div>`
    }
  ],
  quizzes: {
    1: [
      { q: "What is the real win of using AI in VA work?", a: ["Sending messages with no review", "Fast replies that also sound right and are right", "Letting AI set prices", "Replacing the client's brand voice"], c: 1, why: "Speed matters, but accuracy and a human review still come first." },
      { q: "Who stays the final reviewer on every message?", a: ["ChatGPT", "Claude", "The VA", "The AI memory"], c: 2, why: "You own the send." },
      { q: "Which question should you ask before sending?", a: ["Did I answer every customer question?", "Can I skip the date check?", "Should I paste the gate code?", "Is a robotic tone fine?"], c: 0, why: "Unanswered questions create follow-up work and lost trust." }
    ],
    2: [
      { q: "Which five parts make a strong prompt?", a: ["Role, Context, Task, Format, Constraints", "Title, Emoji, Length, Color, Font", "Login, Password, Address, Card, Code", "Only the task"], c: 0, why: "The 5-part formula keeps drafts useful and safe." },
      { q: "What does Constraints add?", a: ["A nicer font", "Limits such as no invented discounts and placeholders for private details", "A requirement to skip review", "Automatic sending"], c: 1, why: "Constraints stop the AI from filling gaps with guesses." },
      { q: "Why use placeholders like [PRICE]?", a: ["They look technical", "They force you to verify the real number before sending", "They hide the task", "They replace the role"], c: 1, why: "Placeholders keep private or changing facts out of the chat." }
    ],
    3: [
      { q: "Which tool is the better first stop for a messy schedule CSV?", a: ["ChatGPT", "Claude", "Neither — never use files", "A social app"], c: 0, why: "ChatGPT is strong at spreadsheet cleanup and comparisons." },
      { q: "Which tool is the better first stop for a delicate complaint reply?", a: ["ChatGPT only", "Claude", "A public review site", "Voice Mode only"], c: 1, why: "Claude is strong at calm, natural tone." },
      { q: "This VA track uses which tools?", a: ["Email only", "ChatGPT and Claude only", "A spreadsheet with no AI", "Any chatbot"], c: 1, why: "Track A stays with ChatGPT and Claude." }
    ],
    4: [
      { q: "What is wrong with “Write a follow-up email for a cleaning quote”?", a: ["It is too long", "It has no role, context, format, or next step", "It uses too many placeholders", "It names the company"], c: 1, why: "A one-line prompt leaves the AI guessing." },
      { q: "A strong makeover should include:", a: ["Real gate codes", "Role, facts, task, format, and limits", "Only emojis", "A request to invent a discount"], c: 1, why: "The 5-part formula is the makeover target." },
      { q: "After a makeover, you should still:", a: ["Send immediately", "Check price, times, and tone", "Delete the prompt", "Paste the full address"], c: 1, why: "A better prompt still needs a human check." }
    ],
    5: [
      { q: "Before a quote email goes out, you must:", a: ["Trust the AI price", "Verify price, inclusions, and slots in the client's sheet and calendar", "Add a discount", "Include the full address"], c: 1, why: "AI can misread a number even in a good draft." },
      { q: "For a public 2-star review reply, you should:", a: ["Share private job details", "Stay calm, avoid excuses, and take it offline", "Argue with the customer", "Promise a refund immediately"], c: 1, why: "Public replies stay professional and private details stay offline." },
      { q: "Job lists pasted into AI should use:", a: ["Gate codes", "Full home addresses", "Job IDs and placeholders", "Customer passwords"], c: 2, why: "IDs keep private access details out of the chat." }
    ],
    6: [
      { q: "The first AI answer is usually:", a: ["Ready to send with no review", "A draft you refine", "A legal document", "A final invoice"], c: 1, why: "Follow-up prompts improve the draft." },
      { q: "A good follow-up asks for:", a: ["One specific change, while keeping the facts", "A completely new invented offer", "The customer's password", "No constraints"], c: 0, why: "Specific follow-ups protect the facts." },
      { q: "If a rewrite changes a date, you should:", a: ["Keep the new date", "Restore the original verified date", "Delete the calendar", "Ask the customer to guess"], c: 1, why: "Facts come from the real schedule, not the rewrite." }
    ],
    7: [
      { q: "When comparing two pricing sheets, you should:", a: ["Share any price the AI reports", "Verify every price against the original sheet", "Upload login details", "Skip the change log"], c: 1, why: "Numbers must match the source file." },
      { q: "Before uploading a document, remove:", a: ["The task", "Gate codes, full addresses, and payment details", "The company name if it is public", "The word please"], c: 1, why: "Private access and payment data never go in the chat." },
      { q: "A safe file prompt asks the AI to:", a: ["Guess missing values", "Flag missing or conflicting items and not invent facts", "Email the customer directly", "Store passwords"], c: 1, why: "The AI should report gaps, not fill them with guesses." }
    ],
    8: [
      { q: "A reusable prompt should keep:", a: ["Stable role, tone, and constraints, with placeholders for changing facts", "One customer's full address", "A password", "No format guidance"], c: 0, why: "Templates save time and stay safe." },
      { q: "Where should client tone notes live?", a: ["In a public review", "In your prompt library or Project", "In a gate-code field", "Only in memory"], c: 1, why: "Saved notes keep each brand voice consistent." },
      { q: "Starting from a saved prompt helps you:", a: ["Skip review", "Avoid a blank page and stay consistent", "Share logins", "Ignore brand voice"], c: 1, why: "Libraries make daily work faster and steadier." }
    ],
    9: [
      { q: "Which item should never be pasted into ChatGPT or Claude?", a: ["Service type", "First name", "Gate or lockbox code", "A public FAQ"], c: 2, why: "Access codes stay in the scheduling system's secure notes." },
      { q: "If a draft includes a refund, you should:", a: ["Send it if it sounds polite", "Confirm the client approved that promise", "Add a bigger refund", "Post it as a review"], c: 1, why: "Only approved remedies can be offered." },
      { q: "The send checklist is complete when:", a: ["The AI says it is done", "Prices, dates, names, tone, and promises are all checked", "The message is short", "You used a template"], c: 1, why: "Human review covers facts and brand voice." }
    ],
    10: [
      { q: "The daily habit starts by:", a: ["Opening a blank chat with no plan", "Scanning today's tasks for one repetitive job", "Pasting a password", "Skipping review"], c: 1, why: "Pick one useful task first." },
      { q: "During the 5-minute practice, you should:", a: ["Write a 5-part prompt, run it, and review the result", "Send the first draft", "Include a lockbox code", "Skip placeholders"], c: 0, why: "Practice the full loop, including review." },
      { q: "After a prompt works well, you should:", a: ["Forget it", "Save the improved version to your library", "Share private customer data", "Stop checking facts"], c: 1, why: "Saved prompts make the next day faster." }
    ]
  },
  library: [
    { cat: "Quotes", title: "Quote email", prompt: "You are the friendly office assistant for BrightPath Cleaning, a US residential cleaning company. Write a quote email to [FIRST NAME], who requested a biweekly standard clean for a 2-bed, 2-bath condo. Price: [PRICE] per visit. They work from home and prefer mornings. Thank them, confirm what's included, offer two morning slots ([SLOT 1], [SLOT 2]), and invite questions. Warm US-English, under 150 words, subject line + body. Do not invent discounts." },
    { cat: "Quotes", title: "SMS quote follow-up", prompt: "Write a short, friendly SMS follow-up from Maple Home Services to [FIRST NAME] about the deep-clean quote we sent on [DAY]. Casual but professional US-English, under 220 characters, no pressure, and end with an easy reply option like \"Reply 1 to book or 2 for questions.\"" },
    { cat: "Quotes", title: "Price objection", prompt: "Act as a calm, confident sales assistant for a US commercial cleaning company. A prospect said our weekly office-cleaning quote is higher than another company's. Write a polite reply that acknowledges their concern, explains our value (trained, insured staff; consistent team; quality checks), and offers only these approved options: [APPROVED OPTIONS]. No discounts unless listed. Under 130 words, friendly US-English." },
    { cat: "Booking", title: "Need to think reply", prompt: "Write a helpful, low-pressure reply from BrightPath Cleaning to [FIRST NAME], who said they need to think about our move-out cleaning quote. Mention their move-out date [DATE], answer common questions (supplies included, how long it takes), and offer to hold a tentative slot. US-English, under 120 words. Only mention limited availability if it is true." },
    { cat: "Booking", title: "Reschedule SMS", prompt: "You're the scheduling coordinator for Maple Home Services. Write a short, apologetic SMS to [FIRST NAME] moving their [SERVICE] from [OLD DAY/TIME] to [NEW DAY/TIME] because [REASON]. Warm US-English, under 300 characters, ask them to reply YES to confirm or suggest another time." },
    { cat: "Complaints", title: "Missed-spot complaint", prompt: "Act as a calm, caring customer service rep for BrightPath Cleaning. A customer says the baseboards and inside of the microwave were missed during a deep clean. Write a reply that thanks them for telling us, apologizes sincerely without blaming the cleaner, and offers [APPROVED FIX — e.g., free re-clean of missed areas]. Professional, warm US-English, under 140 words. Do not promise refunds." },
    { cat: "Reviews", title: "5-star review reply", prompt: "Write a short, genuine reply from the owner of BrightPath Cleaning to this 5-star Google review. Thank them by first name, mention one specific detail they praised, and invite them back. 2–3 sentences, warm US-English, no generic filler.\n\n[PASTE REVIEW]" },
    { cat: "Reviews", title: "2-star review reply", prompt: "Write a professional public reply from Maple Home Services to this 2-star Google review. Acknowledge the issue, apologize without making excuses or sharing private details, and invite them to contact us at [OFFICE PHONE/EMAIL] so we can make it right. Under 90 words, calm US-English.\n\n[PASTE REVIEW]" },
    { cat: "Schedules", title: "Daily job list", prompt: "Act as a dispatcher for a US residential cleaning company. Below is today's raw job list. Sort it by start time, group jobs by cleaner, and flag any overlaps, missing addresses, or missing service types. Output a clean table: Time | Cleaner | Job ID | Service | Notes.\n\n[PASTE JOB LIST — use job IDs, not full addresses]" },
    { cat: "Schedules", title: "Shift reminders", prompt: "Write friendly next-day shift reminders for each cleaner below. Include start time, job ID, service type, and any special notes (pets, supplies, parking). One SMS per cleaner, upbeat and clear, under 250 characters each.\n\n[PASTE CLEANER + JOB LIST]" },
    { cat: "Admin", title: "Call notes to checklist", prompt: "Turn these call notes from my cleaning-business client into a checklist of action items. Mark each with owner and due date if mentioned, and list any open questions I should confirm.\n\n[PASTE NOTES]" },
    { cat: "Admin", title: "Overdue invoice reminder", prompt: "Write a polite, friendly reminder for invoice [#] of [AMOUNT] for [SERVICE] on [DATE], now [X] days past due. Assume it's an oversight, offer help, include how to pay via [PAYMENT LINK/METHOD]. Under 120 words. Do not invent late fees." },
    { cat: "Admin", title: "Spreadsheet cleanup", prompt: "Clean up this customer/service list: standardize names to Title Case, phone numbers to (555) 555-5555, dates to MM/DD/YYYY, remove duplicates, and list every row you changed or couldn't fix.\n\n[ATTACH FILE]" },
    { cat: "SOPs", title: "Cleaning SOP", prompt: "Write an SOP for [TASK — e.g., move-out deep clean] for a US cleaning company. Include purpose, supplies, numbered steps by room, quality checks, and common mistakes. Plain language a new cleaner can follow." },
    { cat: "Social", title: "Social captions", prompt: "You are the social media assistant for BrightPath Cleaning. Write 3 short captions for [OFFER OR THEME]. Warm US-English, no invented prices, include a call to request a quote. Keep each caption under 40 words." },
    { cat: "Email", title: "Holiday schedule email", prompt: "Draft an email to recurring customers of BrightPath Cleaning about [CHANGE — e.g., holiday schedule]. Explain what's changing, which dates are affected, and what they need to do (if anything). Friendly, concise, US-English, with a clear subject line and bullet points." }
  ]
};

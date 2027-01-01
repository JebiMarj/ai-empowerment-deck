/* Shared question bank for self-paced quizzes and Live Session.
   Track A: ChatGPT and Claude only. Track B: Grok, ChatGPT, and Claude together.
   Types: mcq, tf, scenario, poll, open. */
(function (global) {
  "use strict";

  function q(track, module, n, type, prompt, extra) {
    extra = extra || {};
    return {
      id: track + module + "-" + n,
      track: track,
      module: module,
      type: type,
      prompt: prompt,
      options: extra.options || null,
      correct: extra.correct == null ? null : extra.correct,
      explain: extra.explain || "",
      model: extra.model || "",
      checklist: extra.checklist || [],
      time: extra.time || (type === "open" ? 90 : type === "poll" ? 20 : 30),
      points: extra.points || (type === "open" ? 800 : type === "poll" ? 200 : type === "scenario" ? 700 : 500)
    };
  }

  var A = {
    1: [
      q("a", 1, 1, "mcq", "What is the real win of using AI in VA work?", {
        options: ["Sending the first draft with no review", "Fast replies that also sound right and are right", "Letting AI set the client's prices", "Replacing the client's brand voice"],
        correct: 1, explain: "Speed matters, but accuracy and a human review still come first."
      }),
      q("a", 1, 2, "tf", "A VA can send an AI draft as soon as it sounds friendly.", {
        options: ["True", "False"], correct: 1, explain: "Friendly is not enough. Prices, dates, names, and promises still need a human check."
      }),
      q("a", 1, 3, "scenario", "Jordan at BrightPath Cleaning asks a VA to “just use AI and send the quote.” The draft looks polished, but the price was not in the prompt. What should the VA do?", {
        options: ["Send it — the AI usually knows local prices", "Check the price in the client's sheet, then send", "Ask the customer what they want to pay", "Add a discount so the quote feels safer"],
        correct: 1, explain: "The VA owns the send. A missing price must be verified, not guessed.", points: 700
      }),
      q("a", 1, 4, "poll", "Which daily task would you hand to AI first this week?", {
        options: ["Quote follow-up email", "Reschedule SMS", "Review reply", "Call-notes checklist"],
        explain: "There is no single right answer. Start with the repetitive task that costs you the most time."
      }),
      q("a", 1, 5, "open", "Rewrite this weak request into a usable VA prompt: “Write a follow-up.”", {
        model: "You are the friendly office assistant for BrightPath Cleaning. A homeowner asked for a deep-clean quote and has not replied in three days. Write a warm follow-up email that restates the quote as [PRICE], offers two open slots, and invites questions. US-English, under 120 words, subject line + body. Do not invent a discount.",
        checklist: ["Names a role", "Adds the customer situation", "Says what to write", "Gives length or channel", "Adds a limit such as no invented discount"],
        explain: "A usable prompt tells the AI who it is, what happened, what to produce, and what not to invent.",
        points: 800, time: 90
      }),
      q("a", 1, 6, "mcq", "Who stays the final reviewer on every customer message?", {
        options: ["ChatGPT", "Claude", "The VA", "The saved prompt"],
        correct: 2, explain: "The VA owns the send."
      })
    ],
    2: [
      q("a", 2, 1, "mcq", "Which five parts make a strong prompt?", {
        options: ["Role, Context, Task, Format, Constraints", "Title, Emoji, Length, Color, Font", "Login, Password, Address, Card, Code", "Only the task"],
        correct: 0, explain: "The 5-part formula keeps drafts useful and safe."
      }),
      q("a", 2, 2, "tf", "Constraints are optional if the rest of the prompt is detailed.", {
        options: ["True", "False"], correct: 1, explain: "Constraints stop the AI from filling gaps with invented prices, promises, or private details."
      }),
      q("a", 2, 3, "scenario", "A prompt says “Write a nice email to Sarah about the clean” and nothing else. Which missing part is most likely to cause a wrong price or time?", {
        options: ["A longer greeting", "Context and constraints, including placeholders for price and time", "More emojis", "A request to sound confident"],
        correct: 1, explain: "Without facts and limits, the AI may invent the details the customer will treat as real.", points: 700
      }),
      q("a", 2, 4, "poll", "Which prompt part do you most often forget?", {
        options: ["Role", "Context", "Format", "Constraints"],
        explain: "Use the poll to notice your own habit. All five parts belong in a reusable prompt."
      }),
      q("a", 2, 5, "open", "Write a 5-part prompt for a reschedule SMS. Use placeholders for the old time, new time, and reason.", {
        model: "You are the scheduling coordinator for Maple Home Services. Write a short SMS to [FIRST NAME] moving their [SERVICE] from [OLD DAY/TIME] to [NEW DAY/TIME] because [REASON]. Warm US-English, under 300 characters, and ask them to reply YES or suggest another time. Do not include an address or access code.",
        checklist: ["Role", "Context with placeholders", "Clear task", "SMS length and tone", "A privacy or accuracy constraint"],
        points: 900, time: 100
      }),
      q("a", 2, 6, "mcq", "Why use placeholders like [PRICE]?", {
        options: ["They make the prompt look technical", "They force you to verify the real number before sending", "They hide the task from the AI", "They replace the need for a role"],
        correct: 1, explain: "Placeholders keep changing or private facts out of the chat until you check them."
      })
    ],
    3: [
      q("a", 3, 1, "poll", "A messy schedule CSV needs cleanup. Which tool would you open first?", {
        options: ["ChatGPT", "Claude", "Either — I would still verify the result"],
        explain: "Either tool can help. This lesson treats ChatGPT as a strong first stop for spreadsheet cleanup, and you still verify every row."
      }),
      q("a", 3, 2, "mcq", "This VA track uses which tools?", {
        options: ["Email only", "ChatGPT and Claude only", "A spreadsheet with no AI", "Any chatbot"],
        correct: 1, explain: "Track A stays with ChatGPT and Claude."
      }),
      q("a", 3, 3, "scenario", "A customer sent a delicate complaint about a missed bathroom. Tone matters more than speed. Which starting choice matches this lesson?", {
        options: ["Open Claude first for a careful, natural draft", "Paste the customer's full address so the reply feels personal", "Promise a refund in the first sentence", "Skip the draft and send a one-word apology"],
        correct: 0, explain: "Claude is the lesson's starting point when wording needs care. You still decide what is promised.", points: 700
      }),
      q("a", 3, 4, "tf", "If one tool drafts the message, the VA can skip checking dates and prices.", {
        options: ["True", "False"], correct: 1, explain: "Tool choice does not replace the human check."
      }),
      q("a", 3, 5, "open", "Write a short prompt you would paste into either ChatGPT or Claude to turn messy call notes into a checklist. Do not name a product feature that might change.", {
        model: "Turn these call notes into a checklist of action items. Mark owner and due date if mentioned. List any open questions I should confirm. Do not invent owners or dates.\n\n[PASTE NOTES]",
        checklist: ["Asks for a checklist", "Keeps owners and dates only if mentioned", "Asks for open questions", "Says not to invent details"],
        points: 800, time: 80
      }),
      q("a", 3, 6, "mcq", "Before you trust a tool's comparison of two pricing sheets, you should:", {
        options: ["Share the first number it reports", "Verify every price against the original sheets", "Upload the client's login", "Delete the original files"],
        correct: 1, explain: "The source sheet is the authority, whichever tool you opened."
      })
    ],
    4: [
      q("a", 4, 1, "mcq", "What is wrong with “Write a follow-up email for a cleaning quote”?", {
        options: ["It is too long", "It has no role, context, format, or next step", "It uses too many placeholders", "It names the company"],
        correct: 1, explain: "A one-line prompt leaves the AI guessing."
      }),
      q("a", 4, 2, "scenario", "A weak prompt says “Tell the customer we need to reschedule.” The customer is Priya, the clean is Thursday, and the new option is Friday morning. What should the makeover add first?", {
        options: ["A joke", "The real facts and a clear SMS task, with placeholders for anything not yet confirmed", "The customer's full address", "A promise that Friday is guaranteed"],
        correct: 1, explain: "A makeover adds role, facts, task, format, and limits.", points: 700
      }),
      q("a", 4, 3, "tf", "After a makeover, the VA should still check price, times, and tone.", {
        options: ["True", "False"], correct: 0, explain: "A better prompt still needs a human check."
      }),
      q("a", 4, 4, "open", "Rewrite this weak prompt: “Reply to the unhappy customer.” Use a missed-spot complaint and an approved re-clean, not a refund.", {
        model: "Act as a calm customer service rep for BrightPath Cleaning. A customer says the baseboards were missed. Write a reply that thanks them, apologizes without blaming the cleaner, and offers [APPROVED FIX — re-clean of missed areas]. Warm US-English, under 140 words. Do not promise a refund.",
        checklist: ["Role and company", "The actual complaint", "Approved fix only", "Tone and length", "No invented refund"],
        points: 900, time: 100
      }),
      q("a", 4, 5, "poll", "When a draft comes back weak, what do you usually do first?", {
        options: ["Rewrite the prompt", "Ask a follow-up in the same chat", "Start over in the other tool", "Edit the draft by hand"],
        explain: "Any of these can work. The skill is to fix the missing prompt part or ask for one specific change."
      }),
      q("a", 4, 6, "mcq", "A strong makeover should include:", {
        options: ["Real gate codes", "Role, facts, task, format, and limits", "Only emojis", "A request to invent a discount"],
        correct: 1, explain: "The 5-part formula is the makeover target."
      })
    ],
    5: [
      q("a", 5, 1, "scenario", "Maple Home Services got a website lead for a biweekly clean. The VA has the first name, home size, and preferred mornings, but not a confirmed price. What belongs in the quote prompt?", {
        options: ["A guessed price so the email looks complete", "The known facts, [PRICE] as a placeholder, and a reminder to verify the sheet", "The lead's full street address", "A discount the VA invented"],
        correct: 1, explain: "Quote prompts use known facts and placeholders. The price comes from the client's sheet.", points: 700
      }),
      q("a", 5, 2, "mcq", "For a public 2-star review reply, you should:", {
        options: ["Share private job details", "Stay calm, avoid excuses, and take the fix offline", "Argue with the customer", "Promise a refund immediately"],
        correct: 1, explain: "Public replies stay professional. Private details stay offline."
      }),
      q("a", 5, 3, "tf", "Job lists pasted into AI should use job IDs and placeholders, not gate codes.", {
        options: ["True", "False"], correct: 0, explain: "IDs keep private access details out of the chat."
      }),
      q("a", 5, 4, "open", "Write a prompt for a short SMS after a quote was sent and the customer has not replied. Keep it low-pressure.", {
        model: "Write a short, friendly SMS follow-up from Maple Home Services to [FIRST NAME] about the deep-clean quote sent on [DAY]. Casual but professional US-English, under 220 characters, no pressure, and end with an easy reply option. Do not invent a discount.",
        checklist: ["Names the business and first name placeholder", "Refers to the quote without inventing a price", "Sets SMS length", "Keeps the tone low-pressure", "Adds a constraint"],
        points: 800, time: 90
      }),
      q("a", 5, 5, "poll", "Which scenario do you handle most often?", {
        options: ["Quote follow-up", "Reschedule", "Complaint", "Review reply"],
        explain: "Save a prompt for the scenario you repeat most."
      }),
      q("a", 5, 6, "mcq", "Before a quote email goes out, you must:", {
        options: ["Trust the AI price", "Verify price, inclusions, and slots in the client's sheet and calendar", "Add a discount", "Include the full address"],
        correct: 1, explain: "AI can misread a number even in a good draft."
      })
    ],
    6: [
      q("a", 6, 1, "mcq", "The first AI answer is usually:", {
        options: ["Ready to send with no review", "A draft you refine", "A legal document", "A final invoice"],
        correct: 1, explain: "Follow-up prompts improve the draft."
      }),
      q("a", 6, 2, "tf", "A good follow-up asks for one specific change and tells the AI to keep the facts.", {
        options: ["True", "False"], correct: 0, explain: "Specific follow-ups protect prices, dates, and names."
      }),
      q("a", 6, 3, "scenario", "You asked for a warmer rewrite. The new draft changed Thursday 9:00 to Thursday 10:00. What do you do?", {
        options: ["Keep 10:00 because the new draft sounds better", "Restore the verified 9:00 time before sending", "Ask the customer which time they prefer", "Delete the calendar entry"],
        correct: 1, explain: "Facts come from the real schedule, not the rewrite.", points: 700
      }),
      q("a", 6, 4, "open", "Write a follow-up prompt that shortens a draft without letting the AI change prices or times.", {
        model: "Keep the same facts. Make the draft friendlier and shorter, under 120 words. Do not change any price, date, time, or name. Do not add a discount. End with one clear next step.",
        checklist: ["Says to keep the facts", "Asks for a specific change", "Sets a length", "Forbids new promises"],
        points: 800, time: 80
      }),
      q("a", 6, 5, "poll", "Which follow-up do you use most?", {
        options: ["Make it shorter", "Make it warmer", "List unanswered questions", "Turn it into an SMS"],
        explain: "A small set of follow-ups is enough if each one protects the facts."
      }),
      q("a", 6, 6, "mcq", "If a rewrite changes a date, you should:", {
        options: ["Keep the new date", "Restore the original verified date", "Delete the calendar", "Ask the customer to guess"],
        correct: 1, explain: "The schedule is the source of truth."
      })
    ],
    7: [
      q("a", 7, 1, "mcq", "When comparing two pricing sheets, you should:", {
        options: ["Share any price the AI reports", "Verify every price against the original sheet", "Upload login details", "Skip the change log"],
        correct: 1, explain: "Numbers must match the source file."
      }),
      q("a", 7, 2, "tf", "Before uploading a document, remove gate codes, full addresses, and payment details.", {
        options: ["True", "False"], correct: 0, explain: "Private access and payment data never go in the chat."
      }),
      q("a", 7, 3, "scenario", "A client sends a long service agreement. You need the dates and responsibilities, not legal advice. What should the prompt ask for?", {
        options: ["A binding legal opinion", "A plain-English summary of dates, duties, and questions to confirm with the client", "A rewritten contract to send today", "The customer's payment card details"],
        correct: 1, explain: "Ask for a summary and open questions. The client handles legal decisions.", points: 700
      }),
      q("a", 7, 4, "open", "Write a prompt for reviewing an uploaded job export. Ask the AI to flag problems and not guess missing values.", {
        model: "Read the attached job export. Flag duplicate rows, overlapping times, and missing service types. Do not guess values that are not in the file. Return a short change list I can check against the original.",
        checklist: ["Says what to look for", "Forbids guessing", "Asks for a checkable output", "Keeps the original as the source of truth"],
        points: 800, time: 90
      }),
      q("a", 7, 5, "poll", "Which file task shows up most in your week?", {
        options: ["Schedule CSV", "Pricing sheet", "Call transcript", "SOP document"],
        explain: "Match the prompt to the file. Then check the output against that file."
      }),
      q("a", 7, 6, "mcq", "A safe file prompt asks the AI to:", {
        options: ["Guess missing values", "Flag missing or conflicting items and not invent facts", "Email the customer directly", "Store passwords"],
        correct: 1, explain: "The AI should report gaps, not fill them with guesses."
      })
    ],
    8: [
      q("a", 8, 1, "mcq", "A reusable prompt should keep:", {
        options: ["Stable role, tone, and constraints, with placeholders for changing facts", "One customer's full address", "A password", "No format guidance"],
        correct: 0, explain: "Templates save time and stay safe."
      }),
      q("a", 8, 2, "tf", "Starting from a saved prompt means you can skip the final review.", {
        options: ["True", "False"], correct: 1, explain: "A saved prompt speeds the draft. You still check the send."
      }),
      q("a", 8, 3, "scenario", "BrightPath emails are warm and short. Maple commercial emails are more formal. How should a VA reuse one complaint prompt for both?", {
        options: ["Use the same tone for every client", "Keep the structure, and swap in that client's tone notes and approved fix", "Paste both clients' private notes into one chat", "Let the AI invent a brand voice"],
        correct: 1, explain: "The template stays stable. Client tone and approved remedies change.", points: 700
      }),
      q("a", 8, 4, "open", "Turn this one-off request into a reusable template: “Write a review reply for today's 5-star review.”", {
        model: "Write a short, genuine reply from [COMPANY] to this 5-star review. Thank the customer by first name, mention one specific detail they praised, and invite them back. 2–3 sentences, warm US-English, no generic filler.\n\n[PASTE REVIEW]",
        checklist: ["Company placeholder", "Asks for one specific detail", "Sets length and tone", "Leaves the review as an input"],
        points: 800, time: 90
      }),
      q("a", 8, 5, "poll", "Where do you keep prompts today?", {
        options: ["A doc or notes app", "Inside the AI tool's saved workspace", "Chat history only", "I rewrite them each time"],
        explain: "Any saved library works if you can find the prompt and the client's tone notes."
      }),
      q("a", 8, 6, "mcq", "Where should client tone notes live?", {
        options: ["In a public review", "In your prompt library or saved workspace", "In a gate-code field", "Only in memory"],
        correct: 1, explain: "Saved notes keep each brand voice consistent."
      })
    ],
    9: [
      q("a", 9, 1, "mcq", "Which item should never be pasted into ChatGPT or Claude?", {
        options: ["Service type", "First name", "Gate or lockbox code", "A public FAQ"],
        correct: 2, explain: "Access codes stay in the scheduling system's secure notes."
      }),
      q("a", 9, 2, "tf", "A polite draft that offers a refund can be sent even if the client did not approve that remedy.", {
        options: ["True", "False"], correct: 1, explain: "Only approved remedies can be offered."
      }),
      q("a", 9, 3, "scenario", "An AI draft for a late cleaner includes the home's alarm code “so the customer knows we have the notes.” What should the VA do?", {
        options: ["Send it — the customer already knows the code", "Remove the code, use a placeholder if needed, and keep access details in the secure system", "Post the code in the team chat", "Ask the AI to hide the code in a riddle"],
        correct: 1, explain: "Access codes never belong in an AI chat or a customer draft generated from one.", points: 700
      }),
      q("a", 9, 4, "open", "Write the constraints you would add to any customer-message prompt for a cleaning company.", {
        model: "Do not invent prices, discounts, or refunds. Use placeholders for address, phone, and payment details. Do not include gate, alarm, or lockbox codes. Mark any fact I must verify as [VERIFY].",
        checklist: ["No invented prices or promises", "Placeholders for private details", "No access codes", "A verify step"],
        points: 800, time: 80
      }),
      q("a", 9, 5, "poll", "Which check do you most often rush?", {
        options: ["Price", "Date and time", "Tone", "Approved promises"],
        explain: "The send checklist is complete only when prices, dates, names, tone, and promises are all checked."
      }),
      q("a", 9, 6, "mcq", "The send checklist is complete when:", {
        options: ["The AI says it is done", "Prices, dates, names, tone, and promises are all checked", "The message is short", "You used a template"],
        correct: 1, explain: "Human review covers facts and brand voice."
      })
    ],
    10: [
      q("a", 10, 1, "mcq", "The daily habit starts by:", {
        options: ["Opening a blank chat with no plan", "Scanning today's tasks for one repetitive job", "Pasting a password", "Skipping review"],
        correct: 1, explain: "Pick one useful task first."
      }),
      q("a", 10, 2, "scenario", "You have five minutes before the next client call. A quote follow-up is waiting. What is the best use of the time?", {
        options: ["Write a 5-part prompt, draft, and check price and slots", "Send whatever the AI writes first", "Paste the customer's full address to save time", "Skip the follow-up"],
        correct: 0, explain: "The capstone loop is prompt, draft, and review.", points: 700
      }),
      q("a", 10, 3, "tf", "After a prompt works well, you should save the improved version to your library.", {
        options: ["True", "False"], correct: 0, explain: "Saved prompts make the next day faster."
      }),
      q("a", 10, 4, "open", "Write the 5-part prompt you would use for your own capstone task. Use placeholders for any private or changing detail.", {
        model: "You are the office assistant for [COMPANY]. [CONTEXT WITH PLACEHOLDERS]. Write [TASK] in [FORMAT]. Do not invent prices or promises. Use placeholders for private details.",
        checklist: ["Role", "Context", "Task", "Format", "Constraints and placeholders"],
        points: 1000, time: 120
      }),
      q("a", 10, 5, "poll", "Which step of the daily habit will you practice first?", {
        options: ["Pick one task", "Start from a saved prompt", "Review like an editor", "Save what worked"],
        explain: "The habit works when all five steps happen, even if one step is new this week."
      }),
      q("a", 10, 6, "mcq", "During the 5-minute practice, you should:", {
        options: ["Write a 5-part prompt, run it, and review the result", "Send the first draft", "Include a lockbox code", "Skip placeholders"],
        correct: 0, explain: "Practice the full loop, including review."
      })
    ]
  };

  var B = {
    1: [
      q("b", 1, 1, "mcq", "Which tool should you open first for a current, public-info check?", {
        options: ["Grok", "A blank spreadsheet", "Only email", "A password manager"],
        correct: 0, explain: "Grok is the research starting point when timing matters. Verify anything you will brief to the team."
      }),
      q("b", 1, 2, "poll", "You need a structured weekly table from notes you already have. Which tool would you open first?", {
        options: ["Grok", "ChatGPT", "Claude"],
        explain: "This lesson usually starts structured drafts in ChatGPT. The important habit is matching the tool to the first step."
      }),
      q("b", 1, 3, "scenario", "A lead must update an SOP after reading a long current version and a page of change notes. Which starting choice matches this lesson?", {
        options: ["Open Claude first for the long document and careful rewrite", "Paste staff passwords so the SOP is complete", "Publish the first draft with no review", "Ask Grok to invent the missing policy"],
        correct: 0, explain: "Claude is the lesson's starting point for long documents and SOP language.", points: 700
      }),
      q("b", 1, 4, "tf", "One tool should own research, drafting, and final review.", {
        options: ["True", "False"], correct: 1, explain: "Chain the tools, then a human approves."
      }),
      q("b", 1, 5, "open", "Write a one-sentence rule for which tool a lead opens first, without naming a product feature that may change.", {
        model: "Open Grok first only when the answer depends on current public information; open ChatGPT first for a structured draft from facts I already have; open Claude first for a long document or careful rewrite. A human checks the result.",
        checklist: ["Grok for current public info", "ChatGPT for structured drafts", "Claude for long review or SOP writing", "Human check"],
        points: 800, time: 80
      }),
      q("b", 1, 6, "mcq", "Which tool is the usual first stop for SOP writing and long review in this lesson?", {
        options: ["Claude", "SMS only", "A social caption", "Voice notes only"],
        correct: 0, explain: "Claude is the starting point for long documents and careful writing."
      })
    ],
    2: [
      q("b", 2, 1, "mcq", "A practical three-tool chain is:", {
        options: ["Grok research → ChatGPT draft → Claude review", "Send first, research later", "One tool for everything with no review", "Paste codes into all three"],
        correct: 0, explain: "Each tool has a job, then a human approves."
      }),
      q("b", 2, 2, "tf", "After Grok returns live notes, the lead can treat every claim as company policy.", {
        options: ["True", "False"], correct: 1, explain: "Live answers still need a source check."
      }),
      q("b", 2, 3, "scenario", "Grok returned three public tips about holiday scheduling. Two have sources and one does not. What should the lead paste into ChatGPT?", {
        options: ["All three tips as confirmed policy", "Only the verified notes, and a flag that the unsourced tip is unconfirmed", "The raw chat with no review", "A customer's lockbox code for context"],
        correct: 1, explain: "Copy verified facts forward and flag uncertainty.", points: 700
      }),
      q("b", 2, 4, "open", "Write the ChatGPT step of a chain that turns verified notes into a one-page team brief.", {
        model: "You are an operations lead. Using only the notes below, draft a one-page team brief with summary, action items, owners, and due dates. Use a table. Do not add facts that are not in the notes.\n\n[PASTE VERIFIED NOTES]",
        checklist: ["Uses only the notes", "Asks for a structured brief", "Includes owners and dates", "Forbids added facts"],
        points: 900, time: 100
      }),
      q("b", 2, 5, "poll", "Where does your current workflow usually break?", {
        options: ["Research is not verified", "The draft is unstructured", "Nobody reviews the long version", "The send happens too early"],
        explain: "The chain is only as strong as the weakest handoff."
      }),
      q("b", 2, 6, "mcq", "Who approves the final send?", {
        options: ["The chain of tools", "The human lead or VA", "The first draft", "An assistant with no review"],
        correct: 1, explain: "Human review stays last."
      })
    ],
    3: [
      q("b", 3, 1, "mcq", "A weekly summary should include:", {
        options: ["Invented KPIs if data is missing", "Wins, misses, risks, and next priorities from real notes", "Customer gate codes", "Only compliments"],
        correct: 1, explain: "Missing numbers should be flagged, not invented."
      }),
      q("b", 3, 2, "tf", "If a metric is missing, the report should say [NEED DATA] rather than guess.", {
        options: ["True", "False"], correct: 0, explain: "Placeholders keep the report honest."
      }),
      q("b", 3, 3, "scenario", "The export shows 42 jobs completed, but complaint count is blank. The client wants a recap today. What should the lead do?", {
        options: ["Write “zero complaints” to keep the recap positive", "Report 42 jobs, mark complaints as [NEED DATA], and confirm the number before sending", "Ask Grok to estimate complaints", "Leave the recap unsent and say nothing"],
        correct: 1, explain: "Do not invent a missing metric.", points: 700
      }),
      q("b", 3, 4, "open", "Write a prompt that turns a weekly export into a manager summary without inventing numbers.", {
        model: "Using only the numbers and notes below, write a weekly performance summary: headline, KPI table, wins, misses, risks, and three priorities. Do not invent metrics. Flag missing numbers as [NEED DATA].\n\n[PASTE EXPORT OR NOTES]",
        checklist: ["Uses only the source", "Asks for wins, misses, risks, and priorities", "Forbids invented metrics", "Uses [NEED DATA]"],
        points: 900, time: 100
      }),
      q("b", 3, 5, "poll", "Who usually reads your weekly summary?", {
        options: ["The VA team", "The cleaning-business client", "Internal management", "All of these, in different versions"],
        explain: "A client recap should drop internal coaching notes and private staff details."
      }),
      q("b", 3, 6, "mcq", "Claude is useful in reporting when you need:", {
        options: ["A readable narrative after the table exists", "A lockbox code", "To skip the numbers", "To send the report automatically"],
        correct: 0, explain: "Claude can turn a checked table into clear prose."
      })
    ],
    4: [
      q("b", 4, 1, "mcq", "A shift-plan prompt should use:", {
        options: ["Full addresses and alarm codes", "Job IDs and availability", "Customer passwords", "Payment cards"],
        correct: 1, explain: "IDs are enough to plan the week."
      }),
      q("b", 4, 2, "tf", "If AI proposes a schedule, the lead can skip the real scheduling system.", {
        options: ["True", "False"], correct: 1, explain: "The live calendar is the source of truth."
      }),
      q("b", 4, 3, "scenario", "Two cleaners are both listed for Job 184 at 9:00, and Job 190 has no owner. What should the schedule prompt ask the AI to do?", {
        options: ["Pick a winner and hide the conflict", "Flag the overlap and the uncovered job in a table the lead can check", "Text both customers a new time immediately", "Add the home addresses so the plan looks complete"],
        correct: 1, explain: "The draft should surface conflicts. The lead confirms the real calendar.", points: 700
      }),
      q("b", 4, 4, "open", "Write a shift-plan prompt that asks for conflicts and forbids private access details.", {
        model: "Using the availability and job list below, propose a weekly shift plan. Flag overtime risk, travel gaps, overlaps, and jobs with no owner. Table: Day | Cleaner | Job ID | Start | Notes. Do not use full addresses or access codes.\n\n[PASTE AVAILABILITY + JOB IDS]",
        checklist: ["Uses availability and job IDs", "Asks for conflicts", "Requests a table", "Bans addresses and access codes"],
        points: 900, time: 100
      }),
      q("b", 4, 5, "poll", "What causes the most schedule rework on your team?", {
        options: ["Overlaps", "Missing job details", "Late availability changes", "Unclear reminders"],
        explain: "Ask the draft to flag the problem you see most, then confirm it in the live system."
      }),
      q("b", 4, 6, "mcq", "Claude can help scheduling by:", {
        options: ["Checking the plan against the written SOP", "Storing gate codes", "Replacing the calendar", "Approving overtime alone"],
        correct: 0, explain: "SOP review is a document task."
      })
    ],
    5: [
      q("b", 5, 1, "mcq", "A QA prompt should return:", {
        options: ["Only a rewritten draft", "Score, issues, corrected draft, and a coaching note", "The VA's password", "A public complaint"],
        correct: 1, explain: "Leads need both quality and coaching."
      }),
      q("b", 5, 2, "tf", "The QA prompt decides whether the customer message can go out.", {
        options: ["True", "False"], correct: 1, explain: "Quality ownership stays with the lead."
      }),
      q("b", 5, 3, "scenario", "A VA draft is warm, but it offers a free month the client never approved. What should the lead's QA check catch?", {
        options: ["Only spelling", "The unapproved promise, then a coaching note and a corrected draft", "The VA's personal phone number for the customer", "Nothing — warmth is enough"],
        correct: 1, explain: "QA checks facts, privacy, and approved remedies.", points: 700
      }),
      q("b", 5, 4, "open", "Write a QA prompt a lead can reuse on VA drafts.", {
        model: "Review the draft below against this checklist: answered every customer question, dates and times present, price matches [PRICE], warm US-English, no unapproved promises, no private data. Return a score, issues found, a corrected draft, and one coaching note.\n\n[PASTE VA DRAFT]",
        checklist: ["Fixed checklist", "Price placeholder", "Asks for issues and a corrected draft", "Asks for one coaching note"],
        points: 900, time: 100
      }),
      q("b", 5, 5, "poll", "What do you most want QA to catch?", {
        options: ["Wrong price or date", "Unapproved promise", "Private data", "Tone that misses the brand"],
        explain: "Put that check at the top of the QA prompt."
      }),
      q("b", 5, 6, "mcq", "QA should check for:", {
        options: ["Unapproved promises and private data", "Whether the font is trendy", "Whether Grok was used", "Whether the draft is long"],
        correct: 0, explain: "Safety and accuracy matter more than style alone."
      })
    ],
    6: [
      q("b", 6, 1, "mcq", "An SOP should include:", {
        options: ["Purpose, steps, quality checks, and privacy rules", "Real client addresses", "Staff passwords", "Only a title"],
        correct: 0, explain: "A usable SOP is complete and safe."
      }),
      q("b", 6, 2, "scenario", "The move-out SOP changed: photos are now required before leaving. What should the update prompt ask for?", {
        options: ["Only a new title", "What changed, the updated SOP, and a short team briefing", "A public social post", "The client's alarm code in the supplies list"],
        correct: 1, explain: "Teams need the change, not just a new file.", points: 700
      }),
      q("b", 6, 3, "tf", "Grok belongs in SOP work when a public rule or tool may have changed and the lead will verify the source.", {
        options: ["True", "False"], correct: 0, explain: "Live research is only for current external facts, and it still needs a source check."
      }),
      q("b", 6, 4, "open", "Write a prompt that updates an SOP from change notes and produces a team briefing.", {
        model: "Compare the current SOP and the change notes below. Produce: 1) what changed, 2) the updated SOP, 3) a 5-bullet briefing for the VA team. Keep placeholders for private details. Do not add steps that are not in the notes.\n\n[PASTE CURRENT SOP]\n[PASTE CHANGE NOTES]",
        checklist: ["Compares current SOP and notes", "Lists what changed", "Produces the updated SOP", "Adds a short briefing", "Does not invent steps"],
        points: 900, time: 100
      }),
      q("b", 6, 5, "poll", "Which SOP problem slows your team most?", {
        options: ["Steps are outdated", "Steps are too vague", "Privacy rules are missing", "Nobody knows the SOP changed"],
        explain: "An update prompt should fix the problem and brief the team."
      }),
      q("b", 6, 6, "mcq", "When updating an SOP, ask for:", {
        options: ["What changed, the new SOP, and a team briefing", "A shorter password", "A public post", "No version notes"],
        correct: 0, explain: "The team needs the change and the new steps."
      })
    ],
    7: [
      q("b", 7, 1, "mcq", "A client escalation email should:", {
        options: ["Blame a VA by name", "State impact, action, and the next update time", "Promise a refund automatically", "Include the customer's full address"],
        correct: 1, explain: "Clients need a calm, specific update."
      }),
      q("b", 7, 2, "scenario", "BrightPath's owner is upset about two late arrivals. No credit has been approved yet. What may the lead's email promise?", {
        options: ["A refund, to calm the owner", "What happened, what the team is doing, and when the next update will come", "The cleaner's home address", "That the issue will never happen again"],
        correct: 1, explain: "Do not invent a remedy or a guarantee.", points: 700
      }),
      q("b", 7, 3, "tf", "Internal team notes can include the customer's full address if the AI is only drafting.", {
        options: ["True", "False"], correct: 1, explain: "Private customer data stays out of the prompt."
      }),
      q("b", 7, 4, "open", "Write a prompt for a client escalation email. Leave the remedy as [APPROVED REMEDY].", {
        model: "Write an email to a cleaning-business client about [ISSUE]. Acknowledge the impact, state what we know, what we are doing, and when we will update them again ([TIME]). Do not blame a VA by name. Do not promise a refund unless [APPROVED REMEDY] is filled in. Under 160 words, subject line + body.",
        checklist: ["Impact, action, and next update", "No blame by name", "Remedy only if approved", "Length and subject line"],
        points: 900, time: 100
      }),
      q("b", 7, 5, "poll", "Which message is harder for your team to get right?", {
        options: ["Client escalation", "Internal update", "Schedule change", "QA coaching note"],
        explain: "Save a prompt for the message that is hardest to write under pressure."
      }),
      q("b", 7, 6, "mcq", "Internal team notes should:", {
        options: ["Include private customer data", "Say what to do, what not to do, and who to ask", "Be vague", "Skip the owner"],
        correct: 1, explain: "The team needs clear next steps."
      })
    ],
    8: [
      q("b", 8, 1, "mcq", "Meeting extraction should produce:", {
        options: ["Decisions, action items, and open questions", "A new password", "A social caption only", "Unrelated research"],
        correct: 0, explain: "Those three sections make notes usable."
      }),
      q("b", 8, 2, "tf", "If a meeting note has no owner, the AI should guess the most likely person.", {
        options: ["True", "False"], correct: 1, explain: "Write [UNASSIGNED]. Do not invent commitments."
      }),
      q("b", 8, 3, "scenario", "The notes say “someone should update the holiday SOP” and give no date. What should the action list show?", {
        options: ["Owner: the newest VA, due tomorrow", "Owner: [UNASSIGNED], due: [NO DATE]", "Delete the item", "Assign it to the client"],
        correct: 1, explain: "Missing owners and dates stay visible until the lead confirms them.", points: 700
      }),
      q("b", 8, 4, "open", "Write a prompt that turns meeting notes into decisions, actions, and open questions.", {
        model: "Read these meeting notes. Return three sections: Decisions, Action items (owner + due date), and Open questions. If an owner or date is missing, write [UNASSIGNED] or [NO DATE]. Do not invent commitments.\n\n[PASTE NOTES]",
        checklist: ["Three sections", "Owner and due date", "Placeholders for missing fields", "No invented commitments"],
        points: 800, time: 90
      }),
      q("b", 8, 5, "poll", "After a meeting, what usually goes missing?", {
        options: ["The decision", "The owner", "The due date", "The follow-up email"],
        explain: "Ask the extraction prompt to flag the field your team loses most often."
      }),
      q("b", 8, 6, "mcq", "After AI extracts actions, the lead should:", {
        options: ["Confirm owners and dates", "Send without reading", "Delete the notes", "Post them publicly"],
        correct: 0, explain: "The recap is a draft until confirmed."
      })
    ],
    9: [
      q("b", 9, 1, "mcq", "An internal assistant should never:", {
        options: ["Draft a summary", "Flag issues", "Send client messages with no review", "Organize notes"],
        correct: 2, explain: "Sending stays a human action."
      }),
      q("b", 9, 2, "tf", "A saved assistant may hold passwords if that makes the workflow faster.", {
        options: ["True", "False"], correct: 1, explain: "Access secrets stay out of AI tools."
      }),
      q("b", 9, 3, "scenario", "A lead wants an assistant to draft the weekly recap and then email the client automatically. What is the safe version of that workflow?", {
        options: ["Let the assistant send if the draft looks fine", "Let the assistant draft and flag issues; the lead reviews and sends", "Give the assistant the client's inbox password", "Skip the recap"],
        correct: 1, explain: "Assistants draft. Humans send.", points: 700
      }),
      q("b", 9, 4, "open", "Write the ground rules you would give an internal assistant.", {
        model: "You are an internal assistant for a VA team lead. Draft, organize, and flag issues. Never send messages, never invent prices, and never request passwords or access codes. End with: Human review required.",
        checklist: ["Draft and flag only", "No sending", "No invented prices", "No passwords or codes", "Human review line"],
        points: 800, time: 80
      }),
      q("b", 9, 5, "poll", "Where would a saved assistant help your team most?", {
        options: ["Weekly recap draft", "QA checklist", "Meeting actions", "SOP briefing"],
        explain: "Start with one repeated draft, and keep a human approval step."
      }),
      q("b", 9, 6, "mcq", "Every assistant output is:", {
        options: ["Final", "A draft that needs human review", "Ready to publish", "A legal approval"],
        correct: 1, explain: "The lead or VA owns the send."
      })
    ],
    10: [
      q("b", 10, 1, "mcq", "The capstone asks you to:", {
        options: ["Use one tool and skip review", "Chain tools, protect private details, and review both drafts", "Paste a gate code", "Invent a refund"],
        correct: 1, explain: "The workflow is the skill."
      }),
      q("b", 10, 2, "scenario", "BrightPath wants a weekly ops recap after two late arrivals and one missed-spot complaint. No live research is needed. Where should the lead start?", {
        options: ["Grok, even with no current question", "ChatGPT, using the facts already in hand", "A public review reply", "An automatic client email"],
        correct: 1, explain: "Open the tool that matches the first real step.", points: 700
      }),
      q("b", 10, 3, "tf", "The final step is human review of the client draft and the internal draft.", {
        options: ["True", "False"], correct: 0, explain: "Review closes the workflow."
      }),
      q("b", 10, 4, "open", "Write a 3-step workflow for the BrightPath recap: structured draft, careful client email, and human check. Use Grok only if you add a current public question.", {
        model: "Step 1 ChatGPT: using only these facts, draft a recap table of the two late arrivals and one complaint. Do not invent a remedy. Step 2 Claude: write a client email and an internal coaching note from that table. Do not blame a VA by name. Step 3 Lead: check names, times, and approved remedies before anything is sent.",
        checklist: ["Starts with the facts in hand", "Separates draft and careful writing", "Protects private details", "Ends with a human check"],
        points: 1000, time: 120
      }),
      q("b", 10, 5, "poll", "Which capstone habit will you keep after this session?", {
        options: ["Choose the first tool on purpose", "Chain draft and review", "Keep private details out", "End with a human check"],
        explain: "The workflow is complete only when the last step is a human review."
      }),
      q("b", 10, 6, "mcq", "If live research is not needed, you should:", {
        options: ["Use Grok anyway", "Skip Grok and start with the facts you already have", "Wait for a new tool", "Ask the customer to write the SOP"],
        correct: 1, explain: "Open the tool that matches the first real step."
      })
    ]
  };

  function moduleQuestions(track, moduleId) {
    var bank = track === "b" ? B : A;
    return (bank[moduleId] || []).slice();
  }
  function trackQuestions(track) {
    var out = [];
    for (var i = 1; i <= 10; i++) out = out.concat(moduleQuestions(track, i));
    return out;
  }
  function graded(question) {
    return question.type === "mcq" || question.type === "tf" || question.type === "scenario";
  }

  global.QUESTION_BANK = { a: A, b: B };
  global.QuestionBank = {
    moduleQuestions: moduleQuestions,
    trackQuestions: trackQuestions,
    graded: graded
  };
})(window);

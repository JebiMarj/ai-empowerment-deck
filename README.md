# AI Empowerment 2.0

Static training site for Create & Reach. No backend, API keys, or build step.

The original 12-slide deck is folded into **Track A**. Track B is new material for team leads, admins, and managers.

## Open locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Landing page — choose Track A or Track B |
| `track-a.html` | VA Prompting Track (ChatGPT and Claude only) |
| `track-b.html` | Team Leads, Admins & Management Track (Grok + ChatGPT + Claude) |
| `css/app.css` | Shared styles |
| `js/shared.js` | Storage, copy, prompt checker, certificates |
| `js/data-a.js` | Track A modules, quizzes, prompt library |
| `js/data-b.js` | Track B modules, quizzes, prompt library |
| `js/track.js` | Track navigation and interactive widgets |
| `netlify.toml` | Optional Netlify static publish config |
| `render.yaml` | Left in place from the previous host; not required |

### Track A modules

1. Why prompting matters  
2. Anatomy of a great prompt (role, context, task, format, constraints)  
3. ChatGPT vs Claude  
4. Prompt makeovers  
5. Cleaning-business scenarios  
6. Iterating and follow-up prompts  
7. Using files, docs, and data  
8. Templates and reusable prompts  
9. Safety, privacy, and checking AI output  
10. Capstone practice  

Track A tools: prompt builder, rule-based prompt checker, searchable library, quizzes, localStorage progress, printable/downloadable certificate.

### Track B modules

1. Which tool to open first  
2. Chaining tools  
3. Reports and team performance summaries  
4. Schedules and shift planning  
5. QA reviews of VA work  
6. Writing and updating SOPs  
7. Email and client communication  
8. Meeting notes to action items  
9. Working with AI agents and assistants  
10. Capstone workflow  

Track B tools: workflow builder, searchable library, quizzes, localStorage progress, certificate.

## What stays on the device

Progress, quiz answers, learner name, and certificates use `localStorage`. There is no cross-device sync, live AI reply, or AI grading.

## Hosting

This is a plain static site. Publish the repository root.

**Netlify:** new site from this repo, build command empty, publish directory `.` (`netlify.toml` already sets this).

**Any static host:** upload the files as-is.

`render.yaml` is unchanged from the earlier Render setup. The site does not depend on Render.

## Practice names

Examples use generic placeholder businesses such as BrightPath Cleaning and Maple Home Services. Do not paste real client passwords, payment details, gate codes, or full addresses into any AI tool.

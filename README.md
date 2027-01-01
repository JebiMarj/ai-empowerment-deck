# AI Empowerment 2.0

Training site for Create & Reach. The self-paced tracks are static HTML/CSS/JS and need no backend.

The original 12-slide deck is folded into **Track A**. Track B is new material for team leads, admins, and managers. **Live Session** is optional and uses a free Supabase project.

## Design concepts

Three mockup directions live in `design-concepts/`. They do not change the current site. Open `design-concepts/concept-1.html`, `concept-2.html`, or `concept-3.html` and use the tabs for Landing, Module, and Live host.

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
| `js/questions.js` | Shared question bank for self-paced quizzes and Live Session |
| `js/track.js` | Track navigation and interactive widgets |
| `live-host.html` | Trainer view: create a session, push questions, see live results |
| `live-join.html` | Trainee view: join with a code and answer on phone or laptop |
| `config.js` | Supabase URL and public anon key for Live Session |
| `js/live-client.js` | Supabase client, plus a local mock when `?mock=1` is used |
| `supabase/migrations/20270101000000_live_sessions.sql` | Tables, locked-down writes, and cleanup |
| `supabase/migrations/20270101200000_live_function_search_path.sql` | Adds the `extensions` schema to live function search paths |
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

## Question bank

Every module in Track A and Track B has 6 questions in `js/questions.js`. The same bank powers the self-paced module quiz and Live Session.

Each module mixes multiple choice, true/false, a cleaning-business scenario, a poll with no right answer, and an open prompt challenge with a model answer and checklist. Live play uses the suggested time limit and points. Harder scenario and prompt questions are worth more.

A host can run one module or mix questions across a track, or across both tracks.

## What stays on the device

Self-paced progress, quiz answers, learner name, and certificates use `localStorage`. There is no cross-device sync for those tracks, and no live AI reply or AI grading.

## Live Session setup

The hosted site already has `config.js` filled in for the Live Session project. If you set up a new project, follow these steps. If `config.js` still has placeholders, the Live Session pages show **Live mode not configured yet**. Track A and Track B keep working.

1. Go to [https://supabase.com](https://supabase.com) and sign in. Create a free project. Wait until the project says it is ready.
2. In the left menu, open **SQL Editor**. Click **New query**.
3. Open `supabase/migrations/20270101000000_live_sessions.sql` from this repo, copy all of it, paste it into the SQL Editor, and click **Run**. You should see Success.
4. Run `supabase/migrations/20270101200000_live_function_search_path.sql` the same way. This lets the live functions find `gen_random_bytes` in Supabase’s `extensions` schema.
5. In the left menu, open **Project Settings**, then **API** or **API Keys**. Copy the **Project URL**. Copy the **anon** key, or the **publishable** key if that is what your project shows. Do not copy the **service_role** or secret key.
6. Open `config.js` in a text editor. Set `SUPABASE_URL` to the Project URL and `SUPABASE_ANON_KEY` to the anon or publishable key. Save the file.
7. Upload or publish the site again if it is already hosted. Open `live-host.html`, create a session, and share the join code or QR code. Trainees open `live-join.html`.

Sessions expire after 24 hours. Opening the host page also asks the database to delete expired sessions.

For a local dry run without Supabase, open `live-host.html?mock=1` and `live-join.html?mock=1`. Mock mode stores the session in that browser only.

## Live Session privacy

The anon key is safe to put in the website. The host token stays in the trainer's browser. Trainees can submit answers only through the checked database functions, and only while the session is active and unlocked. Correct answers stay hidden until the trainer reveals them.

## Hosting

This is a plain static site. Publish the repository root.

**Netlify:** new site from this repo, build command empty, publish directory `.` (`netlify.toml` already sets this).

**Any static host:** upload the files as-is.

`render.yaml` is unchanged from the earlier Render setup. The site does not depend on Render.

## Practice names

Examples use generic placeholder businesses such as BrightPath Cleaning and Maple Home Services. Do not paste real client passwords, payment details, gate codes, or full addresses into any AI tool.

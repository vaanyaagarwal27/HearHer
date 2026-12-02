# HearHer: Menstrual Pain, Told in Pictures

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](client/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](client/)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?logo=tailwindcss&logoColor=white)](client/src/index.css)
[![Flask](https://img.shields.io/badge/Flask-3.1-000000?logo=flask&logoColor=white)](server/)
[![SQLite](https://img.shields.io/badge/SQLite-SQLAlchemy-003B57?logo=sqlite&logoColor=white)](server/models.py)
[![Groq](https://img.shields.io/badge/AI-Groq_·_gpt--oss--120b-F55036)](server/ai_service.py)
[![Gemini](https://img.shields.io/badge/Gemini-supported-4285F4?logo=google&logoColor=white)](server/ai_service.py)
[![SDG 3](https://img.shields.io/badge/SDG_3-Good_Health-4C9F38)](https://sdgs.un.org/goals/goal3)
[![SDG 10](https://img.shields.io/badge/SDG_10-Reduced_Inequalities-DD1367)](https://sdgs.un.org/goals/goal10)

> **A menstrual care and pain-communication app for people with intellectual disabilities, and the caregivers who support them.**
> The person taps pictures to say *where* it hurts, *what* it feels like, *how much* and *when*. The caregiver gets that report in plain words and in clinical words they can hand to a doctor. They also get easy-read guides, a product matcher and personalised social stories.


**Live app → [hearher.vercel.app](https://hearher.vercel.app/)**

---

## Table of Contents

1. [The Problem](#the-problem)
2. [Positioning: Communication, Not Diagnosis](#positioning-communication-not-diagnosis)
3. [Two Modes](#two-modes)
4. [System Architecture](#system-architecture)
5. [Key Capabilities & Features](#key-capabilities--features)
6. [How AI Is Used (and Where It Isn't)](#how-ai-is-used-and-where-it-isnt)
7. [Accessibility](#accessibility)
8. [Design System](#design-system)
9. [Quickstart](#quickstart)
10. [Local Development & Run Guide](#local-development--run-guide)
11. [Environment Variables](#environment-variables)
12. [Deployment](#deployment)
13. [Core Workflows](#core-workflows)
14. [API Reference](#api-reference)
15. [Data Model](#data-model)
16. [Project Directory Layout](#project-directory-layout)
17. [Engineering Notes](#engineering-notes)
18. [Known Limitations](#known-limitations)
19. [Roadmap](#roadmap)
20. [Team](#team)

---

## The Problem

Period pain is common. For most people, describing it is easy: *"cramps, low down, pretty bad, on and off."*

For a person with an intellectual disability, that sentence can be out of reach. Pain may show up instead as withdrawal, irritability, refusing food or not wanting to go to school, and the people around them have to guess. Researchers call one version of this **diagnostic overshadowing**: a symptom gets put down to the disability instead of being investigated.

Caregivers carry the rest. They have to ask about pain in words the person understands, explain periods before the first one arrives, choose products the person can actually manage, and turn what they've seen into something a doctor can use.

In our literature survey, **none of the menstrual apps reviewed were designed for cognitive accessibility**. They assume reading, typing and a 1–10 pain scale. HearHer starts from the opposite assumption.

---

## Positioning: Communication, Not Diagnosis

HearHer does **not** diagnose, prescribe or give medical advice.

It does one thing: **help a person who can't easily put pain into words get it across, and help the people around them understand it accurately.** Every AI output is phrased only from what the person actually selected. The model is told never to infer a cause, suggest a condition or add a symptom that wasn't chosen.

Every caregiver screen that touches health carries the same line: *this is a starting point, not medical advice; a doctor, nurse or occupational therapist can help with personal needs.*

---

## Two Modes

| | **Self mode**: *"Me"* | **Caregiver mode**: *"I help someone"* |
|---|---|---|
| **Who** | The person with an intellectual disability | A parent, carer, teacher or support worker |
| **Reading load** | As close to zero as possible: pictures, single words, read-aloud on every screen | Normal adult reading |
| **Look** | Calm, large, one question per screen, no motion | Closer to an editorial app: serif headings, cards, more on a screen |
| **What they do** | Tell how they feel, read their stories, learn about their body | See what was shared, prepare a doctor summary, ask better questions, read guides, find products, make stories |

Both modes share one design system (see [Design System](#design-system)). The difference is volume, not style.

---

## System Architecture

```
                 +-------------------------------------------------+
                 |                React client (Vite)              |
                 |                                                 |
                 |  /            Mode select                       |
                 |  /me          Self home ── /pain  (4-step board)|
                 |               /me/stories (reader) /me/learn    |
                 |  /caregiver   Home ── /ask /guides /products    |
                 |               /log /stories                     |
                 |  /settings    Text size · contrast · read-aloud |
                 |                                                 |
                 |  AccessibilityContext → <html data-*> → CSS     |
                 +-------------------------------------------------+
                                        |
                              fetch (lib/api.js)
                                        |
                                        v
                 +-------------------------------------------------+
                 |                 Flask API (:5001)               |
                 |                                                 |
                 |  routes_pain.py     POST/GET /api/pain          |
                 |  routes_stories.py  POST/GET /api/stories       |
                 |  routes_ai.py       /api/ai/phrase-up           |
                 |                     /api/ai/phrase-down         |
                 |                     /api/ai/story               |
                 |                     /api/ai/summarise           |
                 +-------------------------------------------------+
                        |                               |
                        v                               v
         +-----------------------------+   +-----------------------------+
         |  ai_service.py              |   |  SQLite (SQLAlchemy)        |
         |  _generate_json()           |   |  pain_entry                 |
         |   ├─ Groq (default)         |   |  story_cache                |
         |   └─ Gemini (AI_PROVIDER)   |   |  saved_story                |
         |  JSON schema + validation   |   +-----------------------------+
         |  8 s timeout, no retries    |
         |  hand-written stub fallback |
         +-----------------------------+
```

The rule behind the AI layer: **the app must never wait on, or break because of, a model.** Every AI function has a strict JSON schema, a validator, an 8-second timeout and a hand-written fallback. If the provider is slow, down or out of quota, the user still gets a sensible answer.

---

## Key Capabilities & Features

### Self mode

- **Four-step pain board.** *Where* (6 body tiles) → *what it feels like* (pounding, sharp, squeezing, burning, cramping) → *how much* (a little / medium / a lot) → *when* (all the time / comes and goes / when I move). One question per screen.
- **Full-figure body icons.** Every body tile shows the same simple figure with the hurting part filled in, so the person only has to find the coloured spot. A first draft used isolated body-part shapes; one was easily misread, so we redrew all six.
- **Never colour alone.** Pain levels use colour *and* a face *and* 1/2/3 bars *and* a word.
- **"Is this right?" check.** All four answers are shown before sending. *Change* jumps to that one step and comes straight back, with no re-walking the whole flow.
- **"Tell about another place."** One place per report keeps each question simple, and lets a back ache and a tummy cramp each have their own feeling and level.
- **My stories.** Social stories the caregiver made, one page at a time, big text, read-aloud, arrow-key navigation.
- **Learn about my body.** All 11 guides, always at the simple level, with read-aloud.

### Caregiver mode

- **Here is what was shared.** The newest pain report, with two AI phrasings: **"Say it as"** (plain words a parent would say) and **"For the doctor"** (a concise clinical note).
- **Pain log.** Every report, newest first, with both phrasings.
- **Doctor summary.** Pick the last 7, 30 or 90 days and get a one-page summary to hand over at an appointment: an AI-written clinical summary, patterns (most common place, feeling and timing, intensity breakdown, the most severe report), questions to ask the doctor, and a table of every report in clinical words. Prints cleanly on one page with the line *"Not a diagnosis."*
- **Ask about pain.** Type a question the way you'd normally ask it. HearHer rewrites it at the chosen reading level and suggests picture keywords to point at, preferring *"Tummy or head?"* over yes/no, because people with intellectual disabilities often answer "yes" to any yes/no question.
- **Easy-read guides.** 11 guides, each written three times (simple, moderate, standard), with read-aloud. See [the guide list](#the-11-guides).
- **Product matcher.** A four-question, rule-based quiz (no AI) recommending period underwear, easy-open pads, reusable cloth pads or a menstrual cup, with honest pros, cons and an ease-of-use rating.
- **Social story maker.** Pick a name, reading level and topic; get a 5–8 page first-person story; edit any page; save; print one page per sheet.

### Everywhere

- **Settings:** text size (normal / large / huge), high contrast, read-aloud on/off. Remembered across visits, applied to every screen at once.
- **Phone-first layout.** Every screen is capped at phone width, even on a laptop.

#### The 11 guides

What is a period? · Helping with period pain · Changing a pad or period underwear · My body is changing · Getting ready for my period · Staying clean during my period · Tracking my period · Feelings during my period · Telling someone how I feel · Going to the doctor · When to get help

#### Story topics

My first period · Changing a pad · My tummy hurts at school · Telling someone I hurt · Going to the doctor

---

## How AI Is Used (and Where It Isn't)

| Feature | AI? | What the model does | Guardrails |
|---|---|---|---|
| Pain report phrasing (`phrase_up`) | ✅ | Turns `{location, quality, intensity, timing}` into a caregiver sentence and a clinical sentence | Describe only what was selected. No causes, no diagnoses. Max 15 / 20 words. |
| Ask about pain (`phrase_down`) | ✅ | Rewrites a caregiver's question at a reading level and returns 2–4 single-word picture hints | Keep the meaning exactly. Never answer the question or add medical content. Prefer choices to yes/no. |
| Social stories (`generate_story`) | ✅ | Writes a 5–8 page story on a fixed topic | Fixed topic list. First person. Calm and reassuring. No medical advice, no medication. One idea per page. Name only in the title. |
| Doctor summary (`summarise`) | ✅ | Writes a short clinical summary, 3–6 pattern lines and 2–3 questions for the doctor from the selected reports | Describe only patterns in the data. Always include the most severe report. Never diagnose, name conditions or medicines, or suggest causes. Rule-based fallback built from counts. |
| Easy-read guides | ❌ | Hand-written, fixed content | Health information for this audience must be checked and identical every time. |
| Product matcher | ❌ | Rule-based scoring in `productLogic.js` | Recommendations must be explainable. |

### Provider

`AI_PROVIDER=groq` (default) uses **Groq** with `openai/gpt-oss-120b` and strict JSON-schema output. `AI_PROVIDER=gemini` switches to **Google Gemini**. Both go through one helper, `_generate_json(system, prompt, schema)`.

We started on Gemini. The free tier allowed **20 requests per day** per model, which a four-person team testing in parallel used up in a morning, and a retrying SDK call could hold a request open for minutes. Groq's free tier (about 30 requests per minute, 1,000 per day) responds in a second or two. Gemini stays one environment variable away.

### Story caching

Stories are generated once per **topic × reading level** with the placeholder name `{name}`, cached in `story_cache`, and the real name is swapped in on the way out. Five topics × three levels means **at most 15 AI calls, ever**. Every later story loads instantly. Fallback stories are never cached, so the cache only ever holds real generations.

---

## Accessibility

Accessibility is the product, not a feature list. Every self-mode screen follows these rules:

| Rule | How |
|---|---|
| Readable type | **Atkinson Hyperlegible Next**, designed by the Braille Institute for legibility. 19–32 px. Never a light weight. |
| Icon + word on every choice | Enforced by the shared `ChoiceTile` component. |
| Never colour alone | Selection = 4 px border + tick badge + fill. Pain level = colour + face + bars + word. |
| One question per screen | The pain board is four screens, not one form. |
| Big targets | Tiles 116–148 px; buttons 64 px; nothing under 44 px. |
| No motion | Decorative shapes are static; `prefers-reduced-motion` disables all transitions. |
| Read-aloud | A 56 px speaker button on every self-mode screen (Web Speech API). |
| Real controls | `<button>`, `<a>`, `aria-pressed`, visible 4 px focus ring. |
| Contrast | All text ≥ 4.5:1; mustard is only ever a background, never text. |

**Settings** (`/settings`) are held in `AccessibilityContext`, saved to `localStorage`, and applied as `data-text-size` / `data-contrast` attributes on `<html>`. CSS does the rest, so no screen needs to know settings exist. Text size uses `zoom` on `#root`, because the screens use exact pixel sizes from the mockups.

---

## Design System

HearHer's look is warm paper, black ink and soft collage shapes, kept calm and uncluttered for this audience.

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F2EFE4` | Background |
| `paper-light` | `#FBF8F0` | Tiles, nav |
| `ink` | `#101010` | Text, borders, primary buttons |
| `ink-muted` | `#4A4741` | Secondary text |
| `mustard` | `#E0B44A` | Selected tile, "Medium" |
| `sage` / `sage-light` | `#9AA46A` / `#C9D0A4` | Caregiver tile, "A little" |
| `oxblood` | `#8C3B48` | "A lot", stories, body highlights |
| `slate` | `#2C4A63` | Focus ring, products |

| Font | Where |
|---|---|
| Atkinson Hyperlegible Next | All of self mode |
| Instrument Serif | Wordmark, caregiver headings |
| DM Sans | Caregiver body text |
| IBM Plex Mono | Small caregiver labels |

Tokens live in `@theme` in [`client/src/index.css`](client/src/index.css) (Tailwind v4, no config file), so `bg-paper`, `text-ink`, `font-easy` etc. are real utility classes. The full spec is in [`docs/design.md`](docs/design.md), and the four reference screens are in [`docs/mockups/`](docs/mockups/).

---

## Quickstart

You need **Node 20+** and **Python 3.11+**.

```bash
git clone https://github.com/vaanyaagarwal27/HearHer.git
cd HearHer

# Backend (terminal 1)
cd server
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env              # then add your GROQ_API_KEY
python app.py                     # http://127.0.0.1:5001

# Frontend (terminal 2)
cd client
npm install
npm run dev                       # http://localhost:5173
```

Open `http://localhost:5173`. With no API key, the app still works: every AI feature falls back to hand-written text.

---

## Local Development & Run Guide

### Backend

| File | Purpose |
|---|---|
| `server/app.py` | Flask app, CORS, database setup, blueprint registration |
| `server/ai_service.py` | Every AI call: prompts, schemas, provider switch, validation, fallbacks |
| `server/routes_ai.py` | `/api/ai/*`, including input validation and the story cache |
| `server/routes_pain.py` | Pain entries: validate enums, save, phrase with AI, list |
| `server/routes_stories.py` | Saved (caregiver-approved) stories |
| `server/models.py` | `PainEntry`, `StoryCache`, `SavedStory` |

The SQLite database is created automatically on first run and is gitignored. To start fresh, stop the server and delete the `.db` file.

**Port 5001, not 5000:** macOS uses 5000 for AirPlay Receiver. If you see *"Address already in use"*, find the old process with `lsof -i :5001` and stop it with `kill <PID>`.

### Frontend

| Path | Purpose |
|---|---|
| `client/src/App.jsx` | Routes, phone-width container |
| `client/src/components/ui/` | Shared UI kit: `Button`, `ChoiceTile`, `PainLevelRow`, `ProgressDots`, `ReadAloudButton`, `PageShell`, `bodyIcons` |
| `client/src/context/AccessibilityContext.jsx` | Settings state |
| `client/src/features/onboarding/` | Mode select |
| `client/src/features/self/` | Self home, story reader, learn |
| `client/src/features/pain/` | Pain board |
| `client/src/features/caregiver/` | Everything caregiver |
| `client/src/features/settings/` | Settings screen |
| `client/src/lib/api.js` | `apiGet` / `apiPost` against `VITE_API_URL` |

### Quick API checks

```bash
curl http://127.0.0.1:5001/api/health

curl -X POST http://127.0.0.1:5001/api/pain \
  -H "Content-Type: application/json" \
  -d '{"profile_id":1,"location":"lower_abdomen","quality":"cramping","intensity":"moderate","timing":"comes_and_goes","reported_by":"individual"}'

curl http://127.0.0.1:5001/api/pain
```

---

## Environment Variables

### `server/.env`

| Variable | Default | Purpose |
|---|---|---|
| `AI_PROVIDER` | `groq` | `groq` or `gemini` |
| `AI_MODEL` | `openai/gpt-oss-120b` | Groq model |
| `GROQ_API_KEY` | none | Needed when `AI_PROVIDER=groq` |
| `GEMINI_API_KEY` | none | Needed when `AI_PROVIDER=gemini` |
| `DATABASE_URL` | `sqlite:///hearher.db` | SQLAlchemy URL |

### `client/.env.local`

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_URL` | `http://127.0.0.1:5001` | Where the frontend sends API calls |

Never commit `.env`. It is gitignored.

---

## Deployment

| Part | Host | Settings |
|---|---|---|
| Frontend | **Vercel** · [hearher.vercel.app](https://hearher.vercel.app/) | Root directory `client` · build `npm run build` · output `dist` · env `VITE_API_URL=<backend URL>` |
| Backend | **Render** (web service) · [hearher.onrender.com](https://hearher.onrender.com/api/health) | Root directory `server` · build `pip install -r requirements.txt` · start `gunicorn app:app` · env: the variables above |

Both redeploy automatically on every push to `main`. The backend is on Render's free plan, so it sleeps after 15 minutes idle; the first request after that takes about 50 seconds.

---

## Core Workflows

### Workflow 1: A pain report, end to end

1. The person picks **Me** → **Tell how I feel**.
2. Taps a body tile → a feeling → a level → a timing. Progress dots show *Step n of 4*.
3. Checks *"Is this right?"*, taps *Done*.
4. `POST /api/pain` validates every value against the allowed lists (400 if not), saves the entry, then calls `phrase_up` once and stores both phrasings with the entry. The AI runs once per report, not on every page view.
5. The caregiver opens **I help someone**. The home card shows the report: *"Tummy · Cramping · Comes and goes"*, a **Medium** badge, *Say it as* and *For the doctor*.

### Workflow 2: Asking a better question

1. Caregiver → **Ask about pain** → types *"Is the pain constant or intermittent?"*.
2. `phrase_down` returns *"Does it hurt all the time, or sometimes?"* plus hints like `hurt`, `clock`.
3. The caregiver asks it out loud and points at the pictures.

### Workflow 3: Making a social story

1. Caregiver → **Social stories** → name, reading level, topic.
2. The server checks the cache for that topic and level; on a miss, it generates the story with `{name}`, validates it (5–8 pages, first person, single-word image hints) and caches it.
3. The caregiver edits any page, saves (`POST /api/stories`) and optionally prints.
4. In self mode, **My stories** lists it; the person reads one page at a time with read-aloud.

### Workflow 4: Preparing for a doctor's visit

1. Caregiver → **Doctor** → picks a period (7, 30 or 90 days) and types the person's name.
2. The client loads the reports, filters them by date and sends them to `POST /api/ai/summarise`.
3. The screen shows the summary, patterns, questions to ask and a table of every report in clinical words.
4. **Print summary** gives one clean page titled *"Pain summary for [name]"*, ending with *"Prepared with HearHer from the person's own reports. Not a diagnosis."*

### Workflow 5: Adding a guide

1. Add one object to `client/src/features/caregiver/guidesContent.js` with `id`, `title`, `icon` and `levels.simple / moderate / standard`.
2. It appears in caregiver **Guides** and in self-mode **Learn about my body** automatically.
3. Simple level: 3–5 sentences, under 10 words each, concrete words, first person where natural.

---

## API Reference

Base URL: `http://127.0.0.1:5001` in development. All bodies are JSON.

| Method | Path | Body | Returns |
|---|---|---|---|
| GET | `/api/health` | none | `{status, service}` |
| POST | `/api/pain` | `{profile_id, location, quality, intensity, timing, reported_by}` | `201` PainEntry incl. `caregiver_text`, `clinical_text` · `400` on invalid values |
| GET | `/api/pain?profile_id=<id>` | none | PainEntry[], newest first, max 50 (`profile_id` optional) |
| POST | `/api/ai/phrase-up` | `{pain_entry}` | `{caregiver_text, clinical_text}` |
| POST | `/api/ai/phrase-down` | `{question, reading_level}` | `{simple_question, pictograph_hints[]}` · `400` on invalid level |
| POST | `/api/ai/story` | `{profile: {name, comprehension_level}, topic}` | `{title, pages: [{text, image_hint}]}` · `400 INVALID_TOPIC` |
| POST | `/api/ai/summarise` | `{entries}` | `{summary, patterns[], questions[]}` |
| GET | `/api/stories` | none | Saved stories, newest first, max 50 |
| POST | `/api/stories` | `{profile_name, topic, title, pages}` | Saved story |

Allowed values: `reading_level` = `simple | moderate | standard` · `topic` = `first_period | changing_a_pad | tummy_hurts_at_school | telling_someone_i_hurt | going_to_the_doctor`. The full contract, including planned auth routes, is in [`docs/api-contract.md`](docs/api-contract.md).

---

## Data Model

### `PainEntry`

| Field | Allowed values |
|---|---|
| `location` | `lower_abdomen` · `lower_back` · `head` · `thighs` · `chest` · `whole_body` |
| `quality` | `pounding` · `sharp` · `squeezing` · `burning` · `cramping` |
| `intensity` | `mild` · `moderate` · `severe` |
| `timing` | `constant` · `comes_and_goes` · `only_when_moving` |
| `reported_by` | `individual` · `caregiver` |
| `caregiver_text`, `clinical_text` | AI phrasing, stored at save time |
| `note`, `created_at` | Optional note, UTC timestamp |

`StoryCache (topic, comprehension_level, title, pages, created_at)` holds AI-generated templates. `SavedStory (profile_name, topic, title, pages, created_at)` holds caregiver-approved stories. The full model is in [`docs/data-model.md`](docs/data-model.md).

---

## Project Directory Layout

```text
HearHer/
├── README.md
├── CLAUDE.md                       # Project rules for AI coding sessions
├── docs/
│   ├── api-contract.md             # API contract (the shared source of truth)
│   ├── data-model.md               # Tables and allowed values
│   ├── design.md                   # Design system spec
│   └── mockups/                    # Four reference screens (HTML)
│
├── client/                         # React + Vite + Tailwind v4
│   ├── index.html                  # Google Fonts
│   └── src/
│       ├── App.jsx                 # Routes, phone-width container
│       ├── main.jsx                # AccessibilityProvider
│       ├── index.css               # @theme tokens, a11y CSS
│       ├── lib/api.js
│       ├── context/AccessibilityContext.jsx
│       ├── components/ui/          # Shared UI kit
│       └── features/
│           ├── onboarding/         # Mode select
│           ├── self/               # Self home, stories, learn
│           ├── pain/               # Pain board
│           ├── caregiver/          # Home, log, doctor summary, ask, guides, products, stories
│           └── settings/           # Accessibility settings
│
└── server/                         # Flask API
    ├── app.py
    ├── ai_service.py               # Groq / Gemini, schemas, fallbacks
    ├── routes_ai.py
    ├── routes_pain.py
    ├── routes_stories.py
    ├── models.py
    ├── extensions.py               # SQLAlchemy instance
    ├── requirements.txt
    └── .env.example
```

---

## Engineering Notes

- **Contracts first.** `docs/api-contract.md` and `docs/data-model.md` were written before any feature code, so four people could build against fixed field names and allowed values without waiting on each other. The AI routes started as realistic stubs for the same reason.
- **The fallback is part of the feature.** Every AI function returns hand-written text when the model fails. The fallback stories are written to the same standard as the AI ones, because they're what a user sees on a bad day.
- **The timeout must really time out.** Our first 8-second timeout wrapped the call in `with ThreadPoolExecutor()`, which waits for the thread on exit, so one story took five minutes. The fix: the provider client's own timeout (`timeout=8.0, max_retries=0` for Groq; `HttpOptions(timeout=8000)` for Gemini).
- **Don't cache failures.** An early story cache stored fallback stories, which would have served them forever. The cache now only stores real generations.
- **AI once per report.** Phrasing is generated when a pain entry is saved and stored with it, not on every page view, which keeps both cost and latency flat.
- **Yes/no is a trap.** People with intellectual disabilities often answer "yes" to any yes/no question (acquiescence bias). `phrase_down`'s prompt prefers pointing choices.
- **Test icons at the size they ship.** A body-part icon that looked fine at design size read as something else at tile size. We replaced all six with one full figure.

---

## Known Limitations

We would rather state these than have them found.

- **No accounts yet.** There is no login; every report goes to a single demo profile. The auth routes in the API contract are designed but not built.
- **SQLite, not PostgreSQL.** Fine for a prototype; on free hosting the database can reset on redeploy. The SQLAlchemy models are portable to PostgreSQL.
- **Guides were not reviewed by a clinician.** They follow mainstream public health guidance (NHS, WHO) and avoid medicine names and doses, but a nurse or occupational therapist should review them before real use.
- **Story pictures are keywords, not images yet.** Each page carries a one-word `image_hint`; pictograms are on the roadmap.
- **English only.**
- **Read-aloud depends on the browser's voices**, which vary by device.

---

## Roadmap

| Next | What it involves |
|---|---|
| **Ask the guides (RAG)** | Caregivers ask a free-text question; the answer is generated only from the 11 guides, with the source guide named, and says so when the guides don't cover it. |
| **Accounts and linked profiles** | JWT auth, one person linked to several caregivers, entries per profile. |
| **Pictograms** | Map each story `image_hint` to an open pictogram set (e.g. ARASAAC, CC BY-NC-SA) for real pictures on every page. |
| **Hindi and Kannada** | Guides, stories and the pain board in the languages our users speak at home. |
| **PostgreSQL** | Persistent hosted database. |

---

## Team

Four second-year Computer Science students at BMS College of Engineering, Bengaluru.

| Name | USN | Contribution |
|---|---|---|
| **Vaanya Agarwal** ([@vaanyaagarwal27](https://github.com/vaanyaagarwal27)) | 1BF25CS291 | Architecture, design system, AI layer, backend, social stories, integration |
| **Vaishnavi Sendilraj** ([@svaish1312](https://github.com/svaish1312)) | 1BF25CS292 | Pain communication board |
| **Vidya Rohit** ([@vidyarohit0307](https://github.com/vidyarohit0307)) | 1BF25CS296 | Caregiver mode (product matcher, guides, ask about pain), accessibility settings |
| **U Nikhila Sai** ([@NikhilaSai31](https://github.com/NikhilaSai31)) | 1BF25CS288 | Problem research and idea selection |

All four of us researched the problem, shortlisted the SDG-aligned ideas and chose HearHer together.

Built with AI-assisted development (Claude Code), which is its own skill: deciding what to build, splitting it into small checkable steps, and catching it when the answer that comes back is wrong.

### Credits

- Social Stories were developed by Carol Gray; HearHer's story format follows the approach (first person, descriptive, reassuring) but is not affiliated.
- Atkinson Hyperlegible Next © Braille Institute of America, via Google Fonts.
- Health content follows NHS and WHO public guidance.

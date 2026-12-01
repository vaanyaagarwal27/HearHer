# HearHer: notes for Claude Code

## What this is
HearHer is a menstrual care and pain-communication web app for people with **intellectual disabilities** and their caregivers. It's the course project for BMSCE Full Stack Development (26CS3AEFSD), aligned with SDG 3 and SDG 10. It is not a general chronic-pain app.

Two modes:
- **Self mode**: the person with an intellectual disability uses pictures and words to say where it hurts and how much. One question per screen.
- **Caregiver mode**: a parent or carer sees pain entries, asks questions in simple words, reads easy-read guides, finds products and makes social stories.

## Stack
- `client/`: React + Vite + **Tailwind v4** (no tailwind.config file; tokens live in `@theme` in `client/src/index.css`). React Router. Dev server on port 5173.
- `server/`: Flask on **port 5001** (5000 is taken by macOS AirPlay). Python venv in `server/venv`. Run with `venv/bin/python app.py`.
- AI: **Groq** (default) or Gemini, selected by `AI_PROVIDER` env var. Every AI call goes through `server/ai_service.py` via `_generate_json()`; routes under `/api/ai/*` in `server/routes_ai.py`. Model name from `AI_MODEL` env (Groq default: `openai/gpt-oss-120b`; Gemini uses `GEMINI_MODEL` constant).

## Source of truth: read these before building anything
- `docs/design.md`: colours, fonts, sizes, states and accessibility rules.
- `docs/mockups/*.html`: the four screens to copy **exactly** (values, not markup).
- `docs/api-contract.md` and `docs/data-model.md`: fixed contracts. Don't rename fields or allowed values.

## Rules
1. **Never run git commands.** No add, commit, push, pull, checkout or branch. The user does all git herself.
2. **Use design tokens only.** Use Tailwind token classes (`bg-paper`, `text-ink`, `bg-mustard`, `font-easy`, `font-serif`...). No hex codes in components, and **no purple anywhere**.
3. **Reuse the UI kit** in `client/src/components/ui/`: `Button`, `PageShell`, `ReadAloudButton`, `ChoiceTile`, `PainLevelRow`, `ProgressDots`, and the body icons in `bodyIcons.jsx`. Don't make look-alikes.
4. **Self mode:** Atkinson Hyperlegible Next only, every choice has an icon + word, one question per screen, no animation, real `<button>`/`<a>` elements, `aria-pressed` on choices.
5. **AI provider:** `AI_PROVIDER=groq` (default) or `gemini`. Never change model names or API versions to work around an error — show the error and stop. Every AI function keeps its validation and stub fallback. `_source` on returns is internal only; routes strip it before sending to the client.
6. **Quota:** Groq free tier ~30 req/min, 1 000/day — no delay needed in test scripts. Gemini free tier ~5 req/min, 20/day — keep test scripts to 3–5 calls, at least 13 s apart. A `429` is quota, not a bug.
7. Only touch the files the task names. Don't refactor other people's feature folders unless asked.
8. **No explanations needed.** When done, list the files you changed and how to check the result in the browser.

## Ownership
- AI layer, stories, integration: Vaanya
- Pain board (`features/pain/`): Vaishnavi
- Caregiver mode (`features/caregiver/`): Vidya
- Accessibility core, auth, database: Nikhila

## Current state (30 Nov 2026)
- Done: design tokens, UI kit (`/ui` preview route, temporary), caregiver features (product matcher, ask about pain, guides) in the old style, real Gemini for `phrase_up` and `phrase_down`.
- Stubs: `generate_story`, `summarise`; `ModeSelect.jsx`, `PainBoard.jsx`, `StoryGenerator.jsx`.
- Not built: database, pain-entry API, deploy.
- Goal: a deployed, working link by end of day.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A personal dashboard made of small, self-contained HTML apps that share one top bar. There is no build step, no package manager, and no server — every page is opened directly in a browser (double-click or a Live Server extension).

| File | What it is |
|---|---|
| `index.html` | Goals tracker (Day Ring, Goal Ticker, To Do list) — the home page |
| `health.html` | Supplement / daily stack tracker |
| `po-water.html` | Water intake tracker |
| `finance.html` | Finances |
| `gym.html` | Progressive overload gym tracker |
| `topbar.js` | Shared top bar, injected via `<script src="topbar.js" defer></script>` |

## Commands

There is no build, lint, or test tooling in this repo. To work on a page, open its `.html` file directly in a browser (or serve the folder with any static file server) and reload after edits.

## Architecture

- **Each page is a single self-contained HTML file**: inline `<style>` for CSS and one inline `<script>` at the bottom for JS. No bundler, no external JS/CSS dependencies except the shared `topbar.js` and, optionally, the Supabase JS client loaded from a CDN `<script>` tag.
- **State lives in `localStorage`, per page**, with a `storeGet(key)` / `storeSet(key, value)` pair (JSON-serialized) repeated near-identically in each file. There are no shared modules — logic that looks duplicated across pages (date helpers, store helpers, etc.) usually *is* duplicated on purpose, since each HTML file must stand alone.
- **`topbar.js` is the one shared piece.** It self-injects its HTML/CSS into any page that includes it, then reads the *same* localStorage keys the individual pages write, to show live progress pills without importing any page logic:
  - `goals:YYYY-MM-DD` — today's goals (read by `index.html` and mirrored in the topbar's ticker)
  - `stack:items`, `stack:taken:YYYY-MM-DD` — health/supplement tracker state
  - `po_water_v1` — water tracker state
  - Changing a `goals:`-prefixed key dispatches a `window` `goals-changed` CustomEvent so the Goal Ticker on `index.html` re-renders immediately instead of waiting for its 5s cycle.
- **Optional multi-device sync via Supabase.** `topbar.js` and `gym.html` each contain their own `SUPABASE_URL` / `SUPABASE_KEY` constants, checked in as the placeholder string `'PASTE-YOUR-SUPABASE-PROJECT-URL-HERE'` (and `-KEY-HERE`). When left as placeholders, all Supabase code paths no-op and the app runs purely on `localStorage`. If a real project URL/key is filled in, writes are pushed to a `app_state` table (keyed by `key`, upserted via `on_conflict=key`) so state merges across devices. When editing sync logic, preserve the placeholder guard (`indexOf('PASTE-') === 0`) so a fresh clone keeps working offline out of the box.
- **Visual language is consistent across pages** but hand-copied, not shared via CSS: dark theme (`#050506`/`#0a0a0b` backgrounds), glass cards (`rgba(255,255,255,0.04)` + `backdrop-filter: blur`), `-apple-system` body font, `ui-monospace` for numbers/dates, and the semantic colors `--success:#6BE3A4`, `--warning:#F2C063`, `--danger:#FF6B6B`. `BUILD_DASHBOARD.md` documents this style plus the exact component specs (Goal Ticker, Day Ring, To Do List) used to originally generate `index.html` — treat it as the design reference when building a new component in the same visual language, and read it before restyling an existing one.

## Working in this repo

- When adding or changing a feature, edit the one `.html` file it belongs to; don't try to extract shared code into a separate JS file unless explicitly asked — the "one file, fully self-contained" property is intentional (each page must still work if opened on its own).
- If a change needs to be reflected in the top bar (e.g. a new progress pill), it goes in `topbar.js` and must read from the same localStorage key(s) the owning page already uses — don't have `topbar.js` re-implement a page's business logic beyond what's needed to summarize progress.
- Never commit real Supabase URLs/keys — keep the `'PASTE-YOUR-...-HERE'` placeholders in version control.

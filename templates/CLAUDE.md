# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

<!-- ============================================================
     HOW TO USE THIS TEMPLATE
     Copy this file to the root of a new project as CLAUDE.md,
     then replace every {PLACEHOLDER} and delete any section that
     doesn't apply. Keep it short: only include things Claude
     couldn't easily discover by reading the code, and delete
     these comments when done.
     ============================================================ -->

## What this is

{ONE_PARAGRAPH: what the project is, who it's for, and the single most
important constraint — e.g. "no build step, every page opens directly in
a browser", "a REST API deployed to X", "a CLI installed via npm".}

| File / Directory | What it is |
|---|---|
| `{ENTRY_POINT}` | {e.g. the home page / main module / CLI entry} |
| `{KEY_FILE_2}` | {what it does} |
| `{SHARED_CODE}` | {shared pieces and how they're included} |

## Commands

<!-- Only real commands that exist in this repo. If there is no build/
     lint/test tooling, say so explicitly — that saves Claude from
     hunting for it. -->

- Run / preview: `{COMMAND_OR_"open the .html file directly in a browser"}`
- Build: `{COMMAND_OR_"none — no build step"}`
- Lint / format: `{COMMAND_OR_"none"}`
- Test (all): `{COMMAND_OR_"none"}`
- Test (single): `{COMMAND for one test file/case}`

## Architecture

<!-- The "big picture" that requires reading multiple files to piece
     together. 3–6 bullets. Good candidates:
     - where state lives and how it's persisted
     - how the pieces talk to each other (events, keys, APIs)
     - anything intentionally duplicated or intentionally NOT shared
     - optional integrations and how they degrade when unconfigured -->

- **{CORE_PATTERN}** — {e.g. "each page is a single self-contained HTML
  file: inline CSS + one inline script; duplication across pages is
  intentional so each file stands alone".}
- **State**: {where it lives — localStorage keys, DB tables, files — and
  the naming scheme, e.g. `goals:YYYY-MM-DD`, `po_water_v1`.}
- **Cross-component communication**: {events, shared keys, endpoints —
  e.g. "writing a `goals:` key dispatches a `goals-changed` CustomEvent".}
- **Optional integrations**: {e.g. "Supabase sync is guarded by
  placeholder constants ('PASTE-...-HERE'); when unconfigured all sync
  paths no-op and the app runs offline — preserve that guard".}
- **Visual / style conventions**: {theme, fonts, semantic colors, and
  where the design reference lives, e.g. a BUILD_*.md or design doc.}

## Working in this repo

<!-- Project-specific rules only. Delete anything generic. -->

- {RULE: where a new feature goes — e.g. "edit the one file it belongs
  to; don't extract shared modules unless asked".}
- {RULE: boundaries — e.g. "the top bar only reads existing localStorage
  keys; it never re-implements page logic".}
- {RULE: secrets — e.g. "keep the 'PASTE-YOUR-...-HERE' placeholders in
  version control; never commit real keys/URLs".}

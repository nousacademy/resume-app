# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server with HMR
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build (default port 4173)
- No test suite, linter, or framework is configured.

## Architecture

Front end only: Vite + vanilla JavaScript (ES modules) + hand-written CSS, with no runtime dependencies. Do not add a framework or UI library unless the user asks; the Swagger UI styling is intentionally self-contained in `src/styles.css`.

Data flow is one-way:

1. `src/data/resume.js` — the single source of truth for all résumé content. This is the file users edit; keep its shape stable.
2. `src/operations.js` — pure mapping from the résumé model to Swagger-style concepts: `buildGroups()` produces tag groups (`experience`, `projects`, `skills`, `education`, `contact`), each holding operations shaped as `{ id, method, path, summary, description, params, highlights, payload, requestBody? }`; `buildSchemas()` produces the JSON models at the bottom.
3. `src/render.js` — pure HTML template functions. Everything dynamic goes through `esc()`; any new template interpolating data must escape it or build from escaped parts.
4. `src/main.js` — injects the rendered HTML into `#app` and owns all behavior via event delegation on `document`: expand/collapse (operations, tag groups, schema models), Try it out / Execute / Clear / Copy, the filter input, and hash deep links (`#/<tag>/<op-id>`).
5. `src/styles.css` — Swagger UI theme. Method colors are CSS custom properties on `.opblock[data-method="..."]` (`--m`, `--m-bg`); the summary and expanded view inherit from those, so adding a method only needs a new attribute-selector block plus a variable pair in `:root`.

## Conventions and gotchas

- "Execute" is a simulated client-side response — it never makes a network request. For all ops except `post-contact` the response echoes the JSON parsed from the read-only textarea; `post-contact` builds a canned message and validates the JSON body (400 on invalid JSON).
- Operations are looked up by `data-op-id` (e.g. `post-contact`, `get-experience-acme-corp`); `main.js` special-cases `post-contact`, so renaming that id requires updating `execute()` too.
- Request bodies / payloads for each operation are derived in `src/operations.js`; add data fields there as well as in `resume.js` if they should appear in responses.
- `base: "./"` in `vite.config.js` keeps the build portable to sub-path hosting.
- `[hidden]` is forced to `display: none !important` in CSS; toggling visibility is done through the `hidden` property/attribute rather than classes.

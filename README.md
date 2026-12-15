# Resume API

A single-page résumé styled like Swagger UI — front end only, no backend, no runtime dependencies.

## Quick start

```bash
npm install
npm run dev      # local dev server with HMR
npm run build    # production build -> dist/
npm run preview  # serve the production build locally
```

## Editing your résumé

All content lives in [`src/data/resume.js`](src/data/resume.js) — name, summary, contact links, experience, projects, skills, and education. Each entry is rendered as an expandable "API operation":

| Section    | Method | Path                  |
| ---------- | ------ | --------------------- |
| Experience | `GET`  | `/experience/:company` |
| Projects   | `POST` | `/projects/:name`     |
| Skills     | `PUT`  | `/skills/:category`   |
| Education  | `GET`  | `/education/:school`  |
| Contact    | `POST` | `/contact`            |

Adding or removing an item in the data file automatically updates the sections, counts, filter, and interactive responses.

## Features

- Swagger UI–inspired look with per-method colors (GET blue, POST green, PUT orange, …)
- Expandable/collapsible sections and operations with deep links (`#/contact/post-contact`)
- "Try it out" → editable request body → simulated "Execute" with JSON response (validates JSON; the Contact request shows a mail-client link)
- Filter box searching tags, paths, summaries, parameters, and highlights
- "Schemas" section with raw JSON models
- Responsive + print styles (prints the full résumé with all blocks expanded)

## Deploying

`npm run build` produces a fully static site in `dist/`. Because `vite.config.js` sets `base: "./"`, it can be hosted from any path — GitHub Pages, Netlify, Vercel, S3, or a subfolder.

## Project structure

```
index.html              page shell
vite.config.js          Vite config (relative base for static hosting)
src/
  main.js               bootstrap, event delegation, filter, deep links
  render.js             HTML templates + escaping helper
  operations.js         resume data -> Swagger-style operations & schemas
  styles.css            Swagger UI–inspired theme
  data/resume.js        all résumé content
```

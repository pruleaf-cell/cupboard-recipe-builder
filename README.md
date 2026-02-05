# Cupboard Chef

Cupboard Chef is a dynamic, local-first recipe builder web app. Users enter pantry items and adjust preferences, and recipe suggestions update instantly using client-side heuristics only.

## Live behaviour
- No database
- No sign-in
- No external services
- Pantry + preferences persisted locally in browser storage

## Architecture overview
- `data/`: local ingredients, methods, and seed recipes
- `lib/recipe-engine/`: normaliser, scoring, output builder, UK formatters
- `store/`: Zustand persisted pantry and preference state
- `components/`: pantry input, preference controls, results cards and detail drawer/modal
- `app/`: main builder page and about/privacy page

## CI and Pages deployment
- CI workflow runs lint, unit tests, Playwright e2e, and build.
- Deploy workflow builds static export and publishes to GitHub Pages via official Pages actions.
- Next config uses `output: 'export'` and a GitHub Pages base path (`/cupboard-chef`).

## Contributor commands
- `npm ci`
- `npm run dev`
- `npm run lint`
- `npm test`
- `npm run test:e2e`
- `npm run build`

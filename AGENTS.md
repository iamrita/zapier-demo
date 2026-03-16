# AGENTS.md

## Cursor Cloud specific instructions

This is a single-service React + Vite frontend app ("Meeting Dashboard") with no backend or database. All data is static/hardcoded.

### Services

| Service | Command | Port |
|---------|---------|------|
| Vite Dev Server | `npm run dev` | 5173 |

### Lint / Build / Dev

- **Lint:** `npm run lint` — ESLint. Note: there are 2 pre-existing unused-variable warnings in `App.jsx` and `StatsBar.jsx`.
- **Build:** `npm run build` — Vite production build.
- **Dev:** `npm run dev` — starts the Vite dev server with HMR on port 5173. Use `-- --host 0.0.0.0` to expose on all interfaces.
- No automated test suite exists (`package.json` has no `test` script).

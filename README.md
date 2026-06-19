# AdvisorMatch AI — React Prototype

This is a React (Vite) app generated from the AdvisorMatch AI Figma-style prototype board.
Every screen from the original board is now a routed page with sidebar navigation.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
```
Follow the prompts (defaults are fine — Vercel auto-detects Vite).

### Option B — GitHub + Vercel dashboard (recommended)
1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Framework Preset: Vite (auto-detected). Build command: `npm run build`. Output dir: `dist`.
4. Click Deploy.

`vercel.json` is already included so client-side routing (React Router) works correctly on Vercel.

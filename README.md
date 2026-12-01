# Sharanya Chaudhuri · Portfolio

A single-page portfolio built with Vite and React, in a lilac and mint theme.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Edit content

All text lives in `src/content.js`. Colors and fonts are CSS variables at the top of `src/styles.css`.
Images and the resume PDF are in `public/`.

## Deploy

This repo is meant to be named `sharanyachaudhuri.github.io`, so the site is served at
https://sharanyachaudhuri.github.io.

1. Push to the `main` branch on GitHub.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` rebuilds and redeploys the site (see `.github/workflows/deploy.yml`).

# Design system

React components and CSS design tokens, built with [Vite](https://vite.dev/) and TypeScript. This repo is the source of truth until you add a Figma library; token names in `src/tokens/tokens.css` are chosen so they can map to Figma variables later.

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run lint` — ESLint

## Layout

- `src/tokens/` — global CSS variables (semantic + primitives)
- `src/components/` — UI components (barrel export in `src/components/index.ts`)

## Publish to GitHub

1. Create an empty repository on GitHub (no README, or replace later).
2. From this folder:

```bash
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git branch -M main
git push -u origin main
```

If the repo is not initialized yet:

```bash
git init
git add .
git commit -m "Initial commit: Vite React design system scaffold"
```

Then add `origin` and `git push` as above.

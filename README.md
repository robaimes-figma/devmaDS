# Design system

React components and CSS design tokens, built with [Vite](https://vite.dev/) and TypeScript. This repo is the source of truth until you add a Figma library; token names in `src/tokens/tokens.css` are chosen so they can map to Figma variables later.

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run lint` — ESLint

## Layout

- `src/tokens/` — global CSS variables (semantic + primitives)
- `src/components/` — UI components (barrel export in `src/components/index.ts`)

## Git

This folder is already a Git repository on `main`. For future commits, set your name and email (once globally, or per repo):

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Publish to GitHub

1. Create an empty repository on GitHub (no README, or replace this one later).
2. From this folder:

```bash
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

If `origin` already exists, use `git remote set-url origin ...` instead.

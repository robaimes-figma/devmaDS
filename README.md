# Adventure DS

React components and CSS design tokens, built with [Vite](https://vite.dev/) and TypeScript. Token names in `src/tokens/tokens.css` are structured so they can map to Figma variables later.

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run lint` — ESLint

## Layout

- `src/tokens/` — global CSS variables (semantic + primitives)
- `src/components/` — UI components (barrel export in `src/components/index.ts`)

## Git

This folder is a Git repository on `main`. For commits, set your name and email if you have not already:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## GitHub

This project’s remote (example — yours may already match):

```text
git@github.com:robaimes-figma/devmaDS.git
```

Push updates:

```bash
git push -u origin main
```

If `origin` points at the wrong URL:

```bash
git remote set-url origin git@github.com:robaimes-figma/devmaDS.git
```

# AI Agent Instructions for my-landing-app

This repository is a small React/Vite landing‑page template extended with Tailwind CSS
and a few custom components.  The instructions below highlight the patterns an
AI coding agent should know to be productive quickly.

---
## Architecture & Big Picture

1. **Entry point**
   - `src/main.jsx` boots the app.  It renders `<App />` inside `StrictMode`.
   - `App.jsx` currently contains the template demo markup but is the place to
     orchestrate pages or a router.

2. **Pages vs. Components**
   - `src/pages` holds top–level view components (e.g. `Home.jsx`).  New pages
     get imported into `App.jsx` or into a router if/when one is added.
   - `src/components` holds reusable UI pieces such as `Header.jsx` and
     `Hero.jsx`.  Components are PascalCased and always default‑exported.
   - No centralized state library; data flows via props.  Stateful logic lives
     inside individual components unless a shared context is introduced later.

3. **Styling**
   - Tailwind CSS is used everywhere.  Global styles are in `src/index.css` with
     the three Tailwind directives (`@tailwind base;`, `components;`,
     `utilities;`).  Additional component‑specific CSS may live in
     `src/App.css` or in component files via `className` strings.
   - Utility classes often include hover/transition variants and responsive
     prefixes (see `Header.jsx` for examples).

4. **Assets & Static files**
   - `src/assets` for imported images and SVGs.
   - `public/` holds static files served at root (`/vite.svg` etc.).  Import
     static media in JSX (e.g. `import reactLogo from './assets/react.svg'`).

5. **Third‑party integrations**
   - `lucide-react` provides SVG icons; components import named exports such as
     `import { Snapchat, ChevronDown } from 'lucide-react';`.
   - No router or state management libraries installed by default.
   - Vite plugin `@vitejs/plugin-react` enables JSX and Fast Refresh.

6. **Configuration files**
   - `vite.config.js` is the standard template file.
   - Tailwind configuration in `tailwind.config.js`; `npx tailwindcss init -p`
     was used to generate it.
   - ESLint config in `eslint.config.js` (default from the template).

---
## Developer Workflows

- **Install dependencies:** `npm install` (or `pnpm/yarn`) in project root.
- **Run dev server:** `npm run dev` — starts Vite with HMR on `localhost:5173`.
- **Build for production:** `npm run build` produces `dist/`.
- **Preview build:** `npm run preview` serves the production build locally.
- **Lint:** `npm run lint` runs ESLint across the `src` folder.

> There are currently no automated tests; add them under `src/__tests__` if
> necessary and update scripts accordingly.

---
## Coding Conventions & Patterns

- **JSX syntax:** remember to close tags (`<Hero />` not `<Hero />`),
  self‑closing where appropriate.  `Home.jsx` illustrates a small typo that
  must be corrected when editing.
- **Function components:** prefer arrow functions (`const Header = () => {}`) or
  plain functions.  `import React from 'react';` is included even though
  React 18+ doesn’t strictly need it.
- **File organization:** place one component per file.  Use the same name for
  the component and the file (`Header.jsx` exports `Header`).
- **Styling:** Tailwind utilities only; do not introduce external CSS files
  unless a compelling reason exists.  Use inline `className` strings rather
  than CSS modules.
- **Icons:** import needed icons at top of component file; no default export
  from `lucide-react`.
- **Responsive design:** use `sm:`, `md:`, etc. prefixes and apply
  `flex`/`grid` utilities as shown in `Header.jsx`.

---
## Project‑specific Notes

- The app is purposely minimal; additional navigation or pages should follow the
  existing pattern (create under `pages/` and render from `App.jsx`).
- When adding new Tailwind utilities, regenerate types only if using a
  TypeScript setup (currently this project is JavaScript-only).
- Keep global image paths consistent (`/images/foo.jpg` from `public` versus
  imported from `src/assets`).
- The header uses a translucent backdrop and custom gold (`#C5A059`) color; a
  design system has not been extracted yet, so hard-coded values are fine.

---
## When you’re stuck

- Check `package.json` for available scripts.
- Look at similar components under `src/components` for structure and
  Tailwind utility usage.
- Run `npm run lint` to spot syntax/formatting issues (the current `Home.jsx`
  has a missing import that ESLint will catch once configured).


Please review this guidance and let me know if there are any missing details or
other conventions you’d like documented.
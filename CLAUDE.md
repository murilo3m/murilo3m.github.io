# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

This is a Create React App (`react-scripts`) project.

- `npm start` — dev server on http://localhost:3000
- `npm run build` — production build to `build/`
- `npm test` — Jest + React Testing Library in watch mode
- `npm test -- --watchAll=false src/App.test.js` — run a single test file once (CI-style)
- `npm run deploy` — runs `predeploy` (build) then pushes `build/` to the `gh-pages` branch via the `gh-pages` package (manual fallback to the CI deploy)

No separate lint command is wired up; ESLint runs via CRA's `react-app` config during `npm start` / `npm run build`.

## Deployment

`.github/workflows/deploy.yml` runs on push to `main` (and `workflow_dispatch`): it does `npm ci`, `npm run build`, then deploys `build/` to the `gh-pages` branch using `JamesIves/github-pages-deploy-action@v4`. The action authenticates with the `GH_PAT` repo secret (not the default `GITHUB_TOKEN`). `homepage` in `package.json` is `https://murilo3m.github.io`, which CRA uses to set the bundle's public path — keep it set or asset URLs in the deployed build break.

## Architecture

Single-page portfolio. `src/index.js` wraps `<App />` in `HelmetProvider` (react-helmet-async) and a custom `ThemeProvider`.

**Section composition (`src/App.js`).** `Header`, `About`, and `Footer` are eagerly imported. The other sections (`Experience`, `Projects`, `Skills`, `Education`, `Contact`) are `React.lazy` imports rendered inside a single `<Suspense>` with a `SkeletonGrid` fallback — new sections should follow the same lazy pattern unless they're above the fold. `Certifications` is intentionally commented out in `App.js` and `Header.js`; its component and data file still exist for easy re-enable.

**Content is data-driven.** All portfolio content (bio, jobs, projects, skills, schools, certs) lives in `src/data/*.js` as plain JS objects/arrays. Components in `src/components/` import from `src/data/` and render. To update portfolio content, edit the data file — do not hardcode strings in the component JSX.

**Theming.** `src/components/theme/theme-provider.jsx` is a small context that persists theme choice (`light` | `dark` | `system`) to `localStorage` and toggles a `dark` class on `<html>`. Tailwind is configured with `darkMode: 'class'` (`tailwind.config.js`) and reads colors from HSL CSS variables defined in `src/index.css` under `:root` and `.dark`. Use the semantic color tokens (`bg-background`, `text-foreground`, `border-border`, `bg-primary`, etc.) rather than raw Tailwind palette colors so dark mode keeps working.

**Styling stack.** Tailwind + Radix primitives (`@radix-ui/react-*`) + `framer-motion` for animations + `lucide-react` / `react-icons` for icons. `src/lib/utils.js` exports `cn(...inputs)` (clsx + tailwind-merge) — use it whenever conditionally composing class strings. shadcn-style UI primitives live in `src/components/ui/` (currently just `skeleton.jsx`).

**Navigation.** `Header.js` uses native `scrollIntoView` against section `id`s (`about`, `experience`, `projects`, `skills`, `education`, `contact`). When adding a new section, give the wrapping `<section>` the matching `id` and add a nav link in both the desktop `<ul>` and the mobile menu in `Header.js`.

## Gotchas

- `src/App.test.js` is the stock CRA boilerplate (`renders learn react link`) and does not pass against the current `App.js`. Treat it as scaffolding — replace or delete it when adding real tests rather than assuming the suite is green.
- The deploy workflow requires the `GH_PAT` secret to be set on the repo; without it, the action fails even though `npm run build` succeeds locally.

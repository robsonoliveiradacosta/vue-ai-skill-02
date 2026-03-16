# Repository Guidelines

## Project Structure & Module Organization
This repository is a Vue 3 + Vite + TypeScript app. Application code lives in `src/`: `main.ts` bootstraps Vue, `App.vue` is the root component, `router/` holds Vue Router setup, and `stores/` holds Pinia stores. Unit tests live beside source under `src/__tests__/`. End-to-end tests live in `e2e/`. Tooling and project config are at the repo root (`vite.config.ts`, `vitest.config.ts`, `eslint.config.ts`, `tsconfig*.json`).

## Build, Test, and Development Commands
- `npm install`: install dependencies. Use Node `^20.19.0 || >=22.12.0`.
- `npm run dev`: start the Vite dev server with hot reload.
- `npm run build`: run `vue-tsc` type checks, then build production assets.
- `npm run preview`: serve the built app locally for verification.
- `npm run test:unit`: run Vitest unit tests.
- `npm run test:e2e`: run Playwright browser tests.
- `npm run lint`: run oxlint and ESLint with auto-fixes.
- `npm run format`: format `src/` with Prettier.

## Coding Style & Naming Conventions
Use TypeScript and Vue 3 Composition API with `<script setup lang="ts">`. Follow `.editorconfig`: 2-space indentation, LF line endings, UTF-8, and a 100-character line target. Prettier enforces `singleQuote: true` and `semi: false`. Name Vue components in PascalCase, Pinia stores with `use...Store`, and test files with `.spec.ts`. Keep route and store modules small and focused.

## Testing Guidelines
Vitest and Vue Test Utils cover component and unit tests; Playwright covers browser flows. Place unit tests in `src/__tests__/` and mirror the component or module name, for example `App.spec.ts`. Keep assertions user-visible where possible. Run `npm run build`, `npm run test:unit`, and `npm run test:e2e` before opening a substantial PR.

## Commit & Pull Request Guidelines
The existing history uses short imperative messages such as `add skills` and `initial commit`. Keep commits concise, lowercase is acceptable, and describe one logical change per commit. Pull requests should include a brief summary, testing performed, linked issues when relevant, and screenshots or short recordings for UI changes.

## Configuration Notes
Do not commit generated output such as `dist/` or coverage artifacts. If Playwright is run on a fresh machine, install browsers with `npx playwright install`.

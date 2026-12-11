# sample-react-repo

A small React sample built with Vite and TypeScript. The home page has two
components — a counter and a todo list — plus ESLint and a Vitest test suite
that uses React Testing Library.

## Prerequisites

- Node.js 22 or newer
- npm

## Install

```bash
npm install
```

## Run the dev server

```bash
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). The page reloads as
you edit files in `src/`.

## Build

```bash
npm run build
```

This typechecks the project and writes a production bundle to `dist/`. Preview
that bundle with:

```bash
npm run preview
```

## Test

```bash
npm test
```

Tests live next to the components (`src/components/*.test.tsx`). To re-run
them while you edit, use `npm run test:watch`.

## Lint

```bash
npm run lint
```

ESLint is configured for TypeScript and React in `eslint.config.js`.

## Project layout

- `src/App.tsx` — home page
- `src/components/Counter.tsx` — counter
- `src/components/TodoList.tsx` — todo list
- `src/components/*.test.tsx` — component tests
- `vite.config.ts` — Vite and Vitest configuration

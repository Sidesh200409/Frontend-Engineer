# Frontend Engineer — Assessment Solutions

This repository contains working reference implementations for the three problems:

- **problem-1/** — Component Library (React + TypeScript + Styled-Components + Storybook + Vitest + RTL)
- **problem-2/** — E‑commerce Dashboard (Next.js App Router + TypeScript + Tailwind CSS + Chart.js)
- **problem-3/** — Performance Optimization Challenge (React + Webpack + Dynamic Imports + Perf APIs)

Each problem is intentionally **self-contained** with its own `package.json` and scripts so you can run them independently.

---

## Quick Start (per problem)

> Node.js 18+ recommended.

### 1) Problem 1 — Component Library
```bash
cd problem-1
npm install
npm run storybook     # runs Storybook
npm test              # runs unit tests with Vitest + React Testing Library
```

### 2) Problem 2 — E‑commerce Dashboard
```bash
cd problem-2
npm install
npm run dev           # http://localhost:3000
npm run build && npm start  # production build
```

### 3) Problem 3 — Performance Optimization
```bash
cd problem-3
npm install
npm run dev           # development server with webpack-dev-server
npm run build         # production build with code splitting
```

---

## Notes

- These solutions prioritize **accessibility (WCAG 2.1 AA)**, keyboard navigation, ARIA, focus management, and color contrast.
- Lighthouse targets are achievable locally using production builds (minified + code split) and simple static assets.
- Testing uses **Vitest + @testing-library/react** in problem-1.
- The code is kept deliberately compact for review. Real-world projects may extract additional abstractions, add CI, e2e, etc.

Happy hacking!

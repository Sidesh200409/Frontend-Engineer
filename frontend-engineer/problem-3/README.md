# Performance Optimization Challenge

What you'll find here:

- **Code splitting** via `React.lazy` + dynamic imports (see `src/lazy/*`)
- **Virtualized list** to avoid rendering thousands of DOM nodes
- **Asset optimization** via webpack `asset` modules (inlines small images)
- **SplitChunks & runtimeChunk** to reduce bundle duplication and enable long-term caching
- **Performance monitoring** using `PerformanceObserver` (LCP, FID, CLS)

## Run
```bash
npm install
npm run build   # production build (minified, split)
npm run dev     # local dev
```

Open Lighthouse against the production build (e.g., `npx serve dist`) to verify targets.

import React from "react";

const HeavyChart = React.lazy(() => import("./HeavyChart"));
const BigList = React.lazy(() => import("./BigList"));

export function App() {
  return (
    <div className="grid">
      <h1>Performance Optimization Demo</h1>
      <p>This app demonstrates code splitting, image lazy loading, and Performance API metrics.</p>

      <details className="card">
        <summary><strong>Chart (lazy loaded)</strong></summary>
        <React.Suspense fallback={<p>Loading chart…</p>}>
          <HeavyChart />
        </React.Suspense>
      </details>

      <details className="card">
        <summary><strong>Virtualized list (lazy loaded)</strong></summary>
        <React.Suspense fallback={<p>Loading list…</p>}>
          <BigList />
        </React.Suspense>
      </details>

      <PerfMetrics />
    </div>
  );
}

function PerfMetrics() {
  React.useEffect(() => {
    const po = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        // Send to analytics in real app:
        // navigator.sendBeacon("/vitals", JSON.stringify(entry.toJSON()));
        // For demo, log in console:
        console.log("[Perf]", entry.name, entry);
      }
    });
    try {
      po.observe({ type: "largest-contentful-paint", buffered: true });
      po.observe({ type: "first-input", buffered: true });
      po.observe({ type: "layout-shift", buffered: true });
    } catch {}
    return () => po.disconnect();
  }, []);
  return <div className="card"><strong>Performance metrics</strong><p>Open DevTools console to see web vitals logged.</p></div>;
}

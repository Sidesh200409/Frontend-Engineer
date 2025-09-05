import React from "react";

const ITEMS = 5000;
const ROW_HEIGHT = 36;

export default function BigList() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = React.useState(0);
  const visible = 12;
  const start = Math.floor(scrollTop / ROW_HEIGHT);
  const end = Math.min(ITEMS, start + visible + 1);
  const offsetY = start * ROW_HEIGHT;

  return (
    <div
      ref={containerRef}
      onScroll={(e) => setScrollTop((e.target as HTMLDivElement).scrollTop)}
      style={{ height: visible * ROW_HEIGHT, overflow: "auto", border: "1px solid #e2e8f0", borderRadius: 12 }}
      aria-label="Virtualized list"
    >
      <div style={{ height: ITEMS * ROW_HEIGHT, position: "relative" }}>
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {Array.from({ length: end - start }, (_, i) => {
            const idx = start + i;
            return (
              <div key={idx} style={{ height: ROW_HEIGHT, display: "flex", alignItems: "center", padding: "0 12px" }}>
                Row #{idx + 1}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

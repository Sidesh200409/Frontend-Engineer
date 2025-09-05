import React from "react";

export default function HeavyChart() {
  // Simulate heavier module (in real case import chart lib)
  const data = Array.from({ length: 5000 }, (_, i) => Math.sin(i / 10) * 50 + 50);

  return (
    <svg
      viewBox="0 0 500 100"
      width="100%"
      height="160"
      role="img"
      aria-label="Demo chart"
    >
      <polyline
        fill="none"
        stroke="#2563eb"
        strokeWidth="2"
        points={data
          .slice(0, 500)
          .map((v, i) => `${i},${100 - Number(v.toFixed(2))}`)
          .join(" ")}
      />
    </svg>
  );
}


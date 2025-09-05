"use client";
import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Analytics() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{ label: "Revenue", data: [120, 90, 150, 80, 190, 140, 170] }]
  };
  const options = { responsive: true, plugins: { legend: { position: "top" as const }, title: { display: true, text: "Weekly Revenue" } } };
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Analytics</h1>
      <div className="bg-white rounded-2xl shadow p-4">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}

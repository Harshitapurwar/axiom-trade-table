"use client";
import { useEffect, useRef } from "react";
import { Chart, ChartConfiguration } from "chart.js/auto";

let chartInstance: Chart | null = null;

export default function PnlChart() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    // Destroy previous chart before creating a new one
    if (chartInstance) {
      chartInstance.destroy();
    }

    const config: ChartConfiguration = {
      type: "line",
      data: {
        labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
        datasets: [
          {
            label: "PnL",
            data: [0, 3, 2, 4, 1, 6, 2],
            borderColor: "#2A85FF",
            backgroundColor: "rgba(42,133,255,0.3)",
            tension: 0.35,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: "#888" }, grid: { color: "#222" } },
          y: { ticks: { color: "#888" }, grid: { color: "#222" } },
        },
      },
    };

    chartInstance = new Chart(ref.current, config);

    return () => {
      if (chartInstance) {
        chartInstance.destroy();
        chartInstance = null;
      }
    };
  }, []);

  return (
    <div className="w-full h-[240px]">
      <canvas ref={ref} />
    </div>
  );
}

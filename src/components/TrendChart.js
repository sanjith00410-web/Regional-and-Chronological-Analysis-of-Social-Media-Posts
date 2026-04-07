import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function TrendChart({ data }) {
  if (!data) return null;

  const chartData = {
    labels: data.map((item) => item.time),
    datasets: [
      {
        label: "Post Count",
        data: data.map((item) => item.count),
        borderColor: "black",        // 🔥 line color
        backgroundColor: "black",    // 🔥 point color
        borderWidth: 2,
        tension: 0.4,                // smooth curve
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "dark black",           // legend text color
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "dark black",          // x-axis text
        },
      },
      y: {
        ticks: {
          color: "dark black",          // y-axis text
        },
      },
    },
  };

  return (
    <div className="card">
      <h3>Trend Graph</h3>
      <Line data={chartData} options={options} />
    </div>
  );
}
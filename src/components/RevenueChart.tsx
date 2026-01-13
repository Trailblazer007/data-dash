"use client";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function RevenueChart({ revenue }: { revenue: number }) {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue",
        data: [
          revenue * 0.5,
          revenue * 0.6,
          revenue * 0.7,
          revenue * 0.8,
          revenue * 0.9,
          revenue,
        ],
        borderColor: "#000",
        backgroundColor: "rgba(0,0,0,0.1)",
      },
    ],
  };

  return <Line data={data} />;
}

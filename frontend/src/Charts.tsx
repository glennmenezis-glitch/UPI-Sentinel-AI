import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
} from "chart.js";

import { Doughnut, Line } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
);

type ChartsProps = {
  highRisk: number;
  mediumRisk: number;
  lowRisk: number;
  transactions: any[];
};

function Charts({ highRisk, mediumRisk, lowRisk, transactions }: ChartsProps) {
  const data = {
    labels: ["Low Risk", "Medium Risk", "High Risk"],
    datasets: [
      {
        label: "Transactions",
        data: [lowRisk, mediumRisk, highRisk],
        backgroundColor: ["#22c55e", "#eab308", "#ef4444"],
        borderWidth: 0,
      },
    ],
  };

  const activityByDate = transactions.reduce(
    (counts: Record<string, number>, txn: any) => {
      if (!txn.transaction_time) return counts;

      const date = new Date(txn.transaction_time);

      if (Number.isNaN(date.getTime())) return counts;

      const day = date.toISOString().slice(0, 10);

      counts[day] = (counts[day] || 0) + 1;

      return counts;
    },
    {},
  );

  const activityLabels = Object.keys(activityByDate).sort();

  const activityData = {
    labels: activityLabels.map((day) =>
      new Date(`${day}T00:00:00`).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      }),
    ),
    datasets: [
      {
        label: "Transactions per Day",
        data: activityLabels.map((day) => activityByDate[day]),
        borderColor: "#34d399",
        backgroundColor: "rgba(52, 211, 153, 0.15)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="panel">
      <h2>Transaction Risk Distribution</h2>
      <p>Overview of transactions by risk level</p>

      <div style={{ maxWidth: "350px", margin: "auto" }}>
        <Doughnut data={data} />
      </div>
      <hr />

      <h2>Transaction Activity</h2>
      <p>Daily transaction volume over time</p>

      <div style={{ width: "100%", height: "300px" }}>
        <Line
          data={activityData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                labels: {
                  color: "#e5e7eb",
                },
              },
            },
            scales: {
              x: {
                ticks: {
                  color: "#9ca3af",
                },
                grid: {
                  color: "#263244",
                },
              },
              y: {
                beginAtZero: true,
                ticks: {
                  color: "#9ca3af",
                  precision: 0,
                },
                grid: {
                  color: "#263244",
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
}

export default Charts;

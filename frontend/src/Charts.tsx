import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

type ChartsProps = {
  highRisk: number;
  mediumRisk: number;
  lowRisk: number;
};

function Charts({ highRisk, mediumRisk, lowRisk }: ChartsProps) {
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

  return (
    <div className="panel">
      <h2>Transaction Risk Distribution</h2>
      <p>Overview of transactions by risk level</p>

      <div style={{ maxWidth: "350px", margin: "auto" }}>
        <Doughnut data={data} />
      </div>
    </div>
  );
}

export default Charts;

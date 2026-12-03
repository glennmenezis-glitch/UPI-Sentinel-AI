import { useEffect, useState } from "react";
import Charts from "../Charts";
import { getDashboard, getTransactions } from "../api";

function Dashboard() {
  const [dashboard, setDashboard] = useState({
    total_transactions: 0,
    high_risk: 0,
    medium_risk: 0,
    low_risk: 0,
    total_alerts: 0,
  });

  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    getDashboard()
      .then((data) => setDashboard(data))
      .catch((error) => console.error("Dashboard error:", error));

    getTransactions()
      .then((data) => setTransactions(data))
      .catch((error) => console.error("Transactions error:", error));
  }, []);

  return (
    <>
      <Charts
        highRisk={dashboard.high_risk}
        mediumRisk={dashboard.medium_risk}
        lowRisk={dashboard.low_risk}
        transactions={transactions}
      />

      <section className="stats-grid">
        <div className="stat-card">
          <p>Total Transactions</p>
          <h2>{dashboard.total_transactions}</h2>
          <small>All monitored transactions</small>
        </div>

        <div className="stat-card">
          <p>High Risk</p>
          <h2 className="red">{dashboard.high_risk}</h2>
          <small>Requires investigation</small>
        </div>

        <div className="stat-card">
          <p>Medium Risk</p>
          <h2 className="yellow">{dashboard.medium_risk}</h2>
          <small>Confirmation required</small>
        </div>

        <div className="stat-card">
          <p>Low Risk</p>
          <h2 className="green">{dashboard.low_risk}</h2>
          <small>Normal activity</small>
        </div>
      </section>

      <p className="demo-note">UPI Sentinel AI · Live backend data</p>
    </>
  );
}

export default Dashboard;

import "./App.css";
import { useEffect, useState } from "react";
import { getDashboard, getTransactions, getAlerts } from "./api";

function App() {
  const [dashboard, setDashboard] = useState({
    total_transactions: 0,
    high_risk: 0,
    medium_risk: 0,
    low_risk: 0,
    total_alerts: 0,
  });

  const [transactions, setTransactions] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    getDashboard()
      .then((data) => setDashboard(data))
      .catch((error) => console.error("Dashboard error:", error));

    getTransactions()
      .then((data) => setTransactions(data))
      .catch((error) => console.error("Transaction error:", error));

    getAlerts()
      .then((data) => setAlerts(data))
      .catch((error) => console.error("Alerts error:", error));

  }, []);

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">🛡 UPI Sentinel</h2>

        <nav>
          <a className="active">Dashboard</a>
          <a>Transactions</a>
          <a>Fraud Alerts</a>
          <a>Network Analysis</a>
          <a>Investigations</a>
        </nav>

        <div className="sidebar-bottom">
          <p>UPI Sentinel AI</p>
          <small>Fraud Detection System</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Security Dashboard</h1>
            <p>Monitor and analyze suspicious UPI transactions</p>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            System Online
          </div>
        </header>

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

        <section className="dashboard-grid">
          <div className="panel">
            <h2>Recent Transactions</h2>
            <p>Latest monitored payment activity</p>

            {transactions.slice(0, 5).map((txn) => (
              <div className="transaction" key={txn.id}>
                <div>
                  <strong>{txn.transaction_id}</strong>
                  <small>
                    {txn.sender_id} → {txn.receiver_id}
                  </small>
                </div>

                <strong>₹{Number(txn.amount).toLocaleString("en-IN")}</strong>

                <span className={`risk ${txn.risk_level.toLowerCase()}`}>
                  {txn.risk_level}
                </span>
              </div>
            ))}
          </div>

          <div className="panel">
            <h2>Security Overview</h2>
            <p>Current system monitoring status</p>

            <div className="security-item">
              <span>AI Fraud Detection</span>
              <strong className="green">Active</strong>
            </div>

            <div className="security-item">
              <span>Network Analysis</span>
              <strong className="green">Active</strong>
            </div>

            <div className="security-item">
              <span>Alert Monitoring</span>
              <strong className="green">Active</strong>
            </div>
          </div>
        </section>


<section className="panel alerts-panel">
  <h2>Fraud Alerts</h2>
  <p>Suspicious transactions detected by UPI Sentinel AI</p>

  {alerts.length === 0 ? (
    <p>No fraud alerts detected.</p>
  ) : (
    alerts.slice(0, 5).map((alert) => (
      <div className="transaction" key={alert.id}>
        <div>
          <strong>{alert.transaction_id}</strong>
          <small>{alert.message}</small>
        </div>

        <span className={`risk ${alert.risk_level.toLowerCase()}`}>
          {alert.risk_level}
        </span>

        <small>{alert.created_at}</small>
      </div>
    ))
  )}
</section>


        <p className="demo-note">UPI Sentinel AI · Live backend data</p>
      </main>
    </div>
  );
}

export default App;

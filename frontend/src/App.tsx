import "./App.css";

function App() {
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
            <h2>1,284</h2>
            <small>All monitored transactions</small>
          </div>

          <div className="stat-card">
            <p>High Risk</p>
            <h2 className="red">24</h2>
            <small>Requires investigation</small>
          </div>

          <div className="stat-card">
            <p>Medium Risk</p>
            <h2 className="yellow">58</h2>
            <small>Confirmation required</small>
          </div>

          <div className="stat-card">
            <p>Low Risk</p>
            <h2 className="green">1,202</h2>
            <small>Normal activity</small>
          </div>
        </section>

        <section className="dashboard-grid">
          <div className="panel">
            <h2>Recent Transactions</h2>
            <p>Latest monitored payment activity</p>

            <div className="transaction">
              <div>
                <strong>TXN001</strong>
                <small>USER001 → USER002</small>
              </div>
              <strong>₹1,500</strong>
              <span className="risk low">Low</span>
            </div>

            <div className="transaction">
              <div>
                <strong>TXN002</strong>
                <small>USER003 → USER004</small>
              </div>
              <strong>₹25,000</strong>
              <span className="risk high">High</span>
            </div>

            <div className="transaction">
              <div>
                <strong>TXN003</strong>
                <small>USER005 → USER006</small>
              </div>
              <strong>₹8,000</strong>
              <span className="risk medium">Medium</span>
            </div>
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

        <p className="demo-note">Demonstration dashboard · Sample data only</p>
      </main>
    </div>
  );
}

export default App;

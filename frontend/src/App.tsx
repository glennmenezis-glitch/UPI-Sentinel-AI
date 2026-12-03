import "./App.css";
import Charts from "./Charts";
import NetworkGraph from "./NetworkGraph";
import { useEffect, useState } from "react";
import {
  getDashboard,
  getTransactions,
  getAlerts,
  getNetwork,
  getInvestigations,
  updateInvestigation,
  createTransaction,
} from "./api";

function App() {
  const [transactionForm, setTransactionForm] = useState({
    transaction_id: "",
    sender_id: "",
    receiver_id: "",
    amount: "",
  });

  const [simulationResult, setSimulationResult] = useState<any>(null);
  const [simulationError, setSimulationError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTransactionSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setSimulationError("");
    setSimulationResult(null);
    setIsSubmitting(true);

    try {
      const result = await createTransaction({
        transaction_id: transactionForm.transaction_id,
        sender_id: transactionForm.sender_id,
        receiver_id: transactionForm.receiver_id,
        amount: Number(transactionForm.amount),
      });

      setSimulationResult(result);

      const [
        dashboardData,
        transactionData,
        alertData,
        networkData,
        investigationData,
      ] = await Promise.all([
        getDashboard(),
        getTransactions(),
        getAlerts(),
        getNetwork(),
        getInvestigations(),
      ]);

      setDashboard(dashboardData);
      setTransactions(transactionData);
      setAlerts(alertData);
      setNetwork(networkData);
      setInvestigations(investigationData);
    } catch (error) {
      setSimulationError(
        error instanceof Error ? error.message : "Transaction analysis failed",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const [dashboard, setDashboard] = useState({
    total_transactions: 0,
    high_risk: 0,
    medium_risk: 0,
    low_risk: 0,
    total_alerts: 0,
  });

  const [transactions, setTransactions] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const [riskFilter, setRiskFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [alerts, setAlerts] = useState<any[]>([]);
  const [investigations, setInvestigations] = useState<any[]>([]);
  const [updatingInvestigation, setUpdatingInvestigation] = useState("");
  const [investigationMessage, setInvestigationMessage] = useState("");
  const [network, setNetwork] = useState<any>({
    total_accounts: 0,
    total_connections: 0,
    suspicious_accounts: [],
    suspicious_cycles: [],
  });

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

    getNetwork()
      .then((data) => setNetwork(data))
      .catch((error) => console.error("Network error:", error));

    getInvestigations()
      .then((data) => setInvestigations(data))
      .catch((error) => console.error("Investigation error:", error));
  }, []);

  const filteredTransactions = transactions.filter((txn) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      txn.transaction_id.toLowerCase().includes(search) ||
      txn.sender_id.toLowerCase().includes(search) ||
      txn.receiver_id.toLowerCase().includes(search);

    const matchesRisk = riskFilter === "All" || txn.risk_level === riskFilter;

    const matchesStatus = statusFilter === "All" || txn.status === statusFilter;

    return matchesSearch && matchesRisk && matchesStatus;
  });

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

        <section className="dashboard-grid">
          <div className="panel">
            <h2>Recent Transactions</h2>
            <p>Latest monitored payment activity</p>

            {transactions.slice(0, 5).map((txn) => (
              <div
                className="transaction clickable-transaction"
                key={txn.id}
                onClick={() => setSelectedTransaction(txn)}
              >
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

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Accounts</p>
            <h2>{network.total_accounts}</h2>
            <small>Accounts involved in transactions</small>
          </div>

          <div className="stat-card">
            <p>Total Connections</p>
            <h2>{network.total_connections}</h2>
            <small>Transaction relationships</small>
          </div>

          <div className="stat-card">
            <p>Suspicious Accounts</p>
            <h2 className="red">{network.suspicious_accounts.length}</h2>
            <small>Accounts requiring attention</small>
          </div>

          <div className="stat-card">
            <p>Suspicious Cycles</p>
            <h2 className="yellow">{network.suspicious_cycles.length}</h2>
            <small>Circular transaction patterns</small>
          </div>
        </section>

        <section className="panel">
          <h2>Suspicious Accounts</h2>
          <p>Accounts receiving transactions from multiple sources</p>

          {network.suspicious_accounts.length === 0 ? (
            <p>No suspicious accounts detected.</p>
          ) : (
            network.suspicious_accounts.map((account: any, index: number) => (
              <div className="transaction" key={index}>
                <div>
                  <strong>{account.account}</strong>
                  <small>{account.reason}</small>
                </div>

                <span className="risk high">
                  {account.incoming_connections} Connections
                </span>
              </div>
            ))
          )}
        </section>

        <section className="panel">
          <h2>Fraud Network Visualization</h2>
          <p>
            Visual representation of transaction connections between accounts.
            Red nodes indicate suspicious accounts.
          </p>

          <NetworkGraph
            transactions={transactions}
            suspiciousAccounts={network.suspicious_accounts}
          />
        </section>

        <section className="panel">
          <h2>Circular Transactions</h2>
          <p>Detected circular money-transfer patterns</p>

          {network.suspicious_cycles.length === 0 ? (
            <p>No circular transactions detected.</p>
          ) : (
            network.suspicious_cycles.map((cycle: string[], index: number) => (
              <div className="transaction" key={index}>
                <div>
                  <strong>Cycle {index + 1}</strong>
                  <small>{cycle.join(" → ")}</small>
                </div>

                <span className="risk high">Suspicious</span>
              </div>
            ))
          )}
        </section>

        <section className="panel">
          <h2>Transaction History</h2>
          <p>Search and filter all monitored transactions</p>

          <div className="transaction-filters">
            <input
              type="text"
              placeholder="Search Transaction ID, Sender or Receiver..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            <select
              value={riskFilter}
              onChange={(event) => setRiskFilter(event.target.value)}
            >
              <option value="All">All Risk Levels</option>
              <option value="Low">Low Risk</option>
              <option value="Medium">Medium Risk</option>
              <option value="High">High Risk</option>
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Allowed">Allowed</option>
              <option value="Confirmation Required">
                Confirmation Required
              </option>
              <option value="Flagged">Flagged</option>
            </select>
          </div>

          <p>Matching transactions: {filteredTransactions.length}</p>

          {filteredTransactions.length === 0 ? (
            <p>No matching transactions found.</p>
          ) : (
            filteredTransactions.map((txn) => (
              <div
                className="transaction clickable-transaction"
                key={txn.id}
                onClick={() => setSelectedTransaction(txn)}
              >
                <div>
                  <strong>{txn.transaction_id}</strong>
                  <small>
                    {txn.sender_id} → {txn.receiver_id}
                  </small>
                  <small>
                    Amount: ₹{Number(txn.amount).toLocaleString("en-IN")}
                  </small>
                </div>

                <span className={`risk ${txn.risk_level.toLowerCase()}`}>
                  {txn.risk_level}
                </span>

                <span>{txn.status}</span>
              </div>
            ))
          )}
        </section>

        <section className="panel">
          <h2>Transaction Investigations</h2>
          <p>Review suspicious transactions and manage investigation status</p>
          {investigationMessage && (
            <p className="investigation-message">{investigationMessage}</p>
          )}

          {investigations.length === 0 ? (
            <p>No investigations available.</p>
          ) : (
            investigations.map((txn) => (
              <div className="transaction" key={txn.transaction_id}>
                <div>
                  <strong>{txn.transaction_id}</strong>
                  <small>
                    {txn.sender_id} → {txn.receiver_id}
                  </small>
                  <small>
                    Amount: ₹{Number(txn.amount).toLocaleString("en-IN")}
                  </small>
                  <small>Risk Score: {txn.risk_score}/100</small>
                </div>

                <span className={`risk ${txn.risk_level.toLowerCase()}`}>
                  {txn.risk_level}
                </span>

                <select
                  value={txn.investigation_status}
                  disabled={updatingInvestigation === txn.transaction_id}
                  onChange={async (event) => {
                    const newStatus = event.target.value;

                    setUpdatingInvestigation(txn.transaction_id);
                    setInvestigationMessage("");

                    try {
                      await updateInvestigation(txn.transaction_id, newStatus);

                      const [updatedInvestigations, updatedTransactions] =
                        await Promise.all([
                          getInvestigations(),
                          getTransactions(),
                        ]);

                      setInvestigations(updatedInvestigations);
                      setTransactions(updatedTransactions);

                      if (
                        selectedTransaction?.transaction_id ===
                        txn.transaction_id
                      ) {
                        const updatedTransaction = updatedTransactions.find(
                          (item: any) =>
                            item.transaction_id === txn.transaction_id,
                        );

                        setSelectedTransaction(updatedTransaction || null);
                      }

                      setInvestigationMessage(
                        `${txn.transaction_id} status updated to ${newStatus}.`,
                      );
                    } catch (error) {
                      console.error("Investigation update error:", error);

                      setInvestigationMessage(
                        "Failed to update investigation status.",
                      );
                    } finally {
                      setUpdatingInvestigation("");
                    }
                  }}
                >
                  <option value="Pending">Pending</option>
                  <option value="Under Investigation">
                    Under Investigation
                  </option>
                  <option value="Resolved">Resolved</option>
                </select>
                {updatingInvestigation === txn.transaction_id && (
                  <small>Updating...</small>
                )}
              </div>
            ))
          )}
        </section>

        <section className="panel">
          <h2>Transaction Simulator</h2>
          <p>Enter simulated UPI transaction details for AI fraud analysis</p>

          <form onSubmit={handleTransactionSubmit}>
            <div className="simulator-form">
              <input
                type="text"
                placeholder="Transaction ID"
                value={transactionForm.transaction_id}
                onChange={(event) =>
                  setTransactionForm({
                    ...transactionForm,
                    transaction_id: event.target.value,
                  })
                }
                required
              />

              <input
                type="text"
                placeholder="Sender ID"
                value={transactionForm.sender_id}
                onChange={(event) =>
                  setTransactionForm({
                    ...transactionForm,
                    sender_id: event.target.value,
                  })
                }
                required
              />

              <input
                type="text"
                placeholder="Receiver ID"
                value={transactionForm.receiver_id}
                onChange={(event) =>
                  setTransactionForm({
                    ...transactionForm,
                    receiver_id: event.target.value,
                  })
                }
                required
              />

              <input
                type="number"
                placeholder="Amount in ₹"
                min="0.01"
                step="0.01"
                value={transactionForm.amount}
                onChange={(event) =>
                  setTransactionForm({
                    ...transactionForm,
                    amount: event.target.value,
                  })
                }
                required
              />

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Analyzing..." : "Analyze Transaction"}
              </button>
            </div>
          </form>

          {simulationError && <p className="red">{simulationError}</p>}

          {simulationResult && (
            <div
              className={`simulation-result ${simulationResult.risk_level.toLowerCase()}-result`}
            >
              <h3>AI Analysis Result</h3>

              <p>
                Risk Score: <strong>{simulationResult.risk_score}/100</strong>
              </p>

              <p>
                Risk Level: <strong>{simulationResult.risk_level}</strong>
              </p>

              <div className="response-decision">
                <h3>Risk-Based Response Decision</h3>

                {simulationResult.risk_level === "High" ? (
                  <div className="response-high">
                    <h4>🚨 FLAG FOR INVESTIGATION</h4>
                    <p>
                      High-risk transaction detected. Send it for manual
                      investigation.
                    </p>
                  </div>
                ) : simulationResult.risk_level === "Medium" ? (
                  <div className="response-medium">
                    <h4>⚠️ REQUEST CONFIRMATION</h4>
                    <p>
                      Ask for additional confirmation before approving the
                      simulation.
                    </p>
                  </div>
                ) : (
                  <div className="response-low">
                    <h4>✅ ALLOW SIMULATION</h4>
                    <p>
                      Low-risk transaction. No suspicious activity requiring
                      intervention.
                    </p>
                  </div>
                )}
              </div>

              <h4>Detection Reasons</h4>

              {simulationResult.reasons?.length > 0 ? (
                simulationResult.reasons.map(
                  (reason: string, index: number) => (
                    <p key={index}>• {reason}</p>
                  ),
                )
              ) : (
                <p>No suspicious activity detected.</p>
              )}
            </div>
          )}
        </section>

        {selectedTransaction && (
          <section className="panel">
            <h2>Transaction Details</h2>

            <p>
              Transaction ID:{" "}
              <strong>{selectedTransaction.transaction_id}</strong>
            </p>

            <p>
              Sender: <strong>{selectedTransaction.sender_id}</strong>
            </p>

            <p>
              Receiver: <strong>{selectedTransaction.receiver_id}</strong>
            </p>

            <p>
              Amount:{" "}
              <strong>
                ₹{Number(selectedTransaction.amount).toLocaleString("en-IN")}
              </strong>
            </p>

            <p>
              Transaction Time:{" "}
              <strong>{selectedTransaction.transaction_time}</strong>
            </p>

            <hr />

            <h3>AI Risk Analysis</h3>

            <p>
              Risk Score: <strong>{selectedTransaction.risk_score}/100</strong>
            </p>

            <p>
              Risk Level: <strong>{selectedTransaction.risk_level}</strong>
            </p>

            <h3>Fraud Detection Reasons</h3>

            {selectedTransaction.detection_reasons?.length > 0 ? (
              <ul>
                {selectedTransaction.detection_reasons.map(
                  (reason: string, index: number) => (
                    <li key={index}>{reason}</li>
                  ),
                )}
              </ul>
            ) : (
              <p>No specific detection reasons recorded.</p>
            )}

            <hr />

            <h3>Machine Learning Analysis</h3>

            <p>
              Anomaly Detected:{" "}
              <strong>{selectedTransaction.ml_anomaly ? "Yes" : "No"}</strong>
            </p>

            <p>
              ML Anomaly Score:{" "}
              <strong>{selectedTransaction.ml_anomaly_score}</strong>
            </p>

            <h3>Recommended Action</h3>

            <p>
              <strong>
                {selectedTransaction.risk_level === "High"
                  ? "FLAG_FOR_REVIEW"
                  : selectedTransaction.risk_level === "Medium"
                    ? "REQUEST_CONFIRMATION"
                    : "ALLOW_SIMULATION"}
              </strong>
            </p>

            <hr />

            <h3>Transaction Status</h3>

            <p>
              Payment Status: <strong>{selectedTransaction.status}</strong>
            </p>

            <p>
              Investigation Status:{" "}
              <strong>{selectedTransaction.investigation_status}</strong>
            </p>

            <button onClick={() => setSelectedTransaction(null)}>
              Close Details
            </button>
          </section>
        )}

        <p className="demo-note">UPI Sentinel AI · Live backend data</p>
      </main>
    </div>
  );
}

export default App;

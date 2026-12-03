import { useEffect, useState } from "react";
import { getTransactions } from "../api";

function Transactions() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);

  useEffect(() => {
    getTransactions()
      .then((data) => setTransactions(data))
      .catch((error) => console.error("Transactions error:", error));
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
    <>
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
            <option value="Confirmation Required">Confirmation Required</option>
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
            Risk Score: <strong>{selectedTransaction.risk_score}/100</strong>
          </p>
          <p>
            Risk Level: <strong>{selectedTransaction.risk_level}</strong>
          </p>
          <p>
            Payment Status: <strong>{selectedTransaction.status}</strong>
          </p>
          <p>
            Investigation Status:{" "}
            <strong>{selectedTransaction.investigation_status}</strong>
          </p>

          <h3>Detection Reasons</h3>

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

          <button onClick={() => setSelectedTransaction(null)}>
            Close Details
          </button>
        </section>
      )}
    </>
  );
}

export default Transactions;

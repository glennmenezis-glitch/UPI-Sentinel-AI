import { useEffect, useState } from "react";
import {
  getInvestigations,
  getTransactions,
  updateInvestigation,
} from "../api";

function Investigations() {
  const [investigations, setInvestigations] = useState<any[]>([]);
  const [updatingInvestigation, setUpdatingInvestigation] = useState("");
  const [investigationMessage, setInvestigationMessage] = useState("");

  useEffect(() => {
    getInvestigations()
      .then((data) => setInvestigations(data))
      .catch((error) => console.error("Investigation error:", error));
  }, []);

  const handleStatusChange = async (
    transactionId: string,
    newStatus: string,
  ) => {
    setUpdatingInvestigation(transactionId);
    setInvestigationMessage("");

    try {
      await updateInvestigation(transactionId, newStatus);

      const [updatedInvestigations] = await Promise.all([
        getInvestigations(),
        getTransactions(),
      ]);

      setInvestigations(updatedInvestigations);

      setInvestigationMessage(
        `${transactionId} status updated to ${newStatus}.`,
      );
    } catch (error) {
      console.error("Investigation update error:", error);
      setInvestigationMessage("Failed to update investigation status.");
    } finally {
      setUpdatingInvestigation("");
    }
  };

  return (
    <section className="panel">
      <h2>Transaction Investigations</h2>
      <p>Review suspicious transactions and manage investigation status.</p>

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
              onChange={(event) =>
                handleStatusChange(txn.transaction_id, event.target.value)
              }
            >
              <option value="Pending">Pending</option>
              <option value="Under Investigation">Under Investigation</option>
              <option value="Resolved">Resolved</option>
            </select>

            {updatingInvestigation === txn.transaction_id && (
              <small>Updating...</small>
            )}
          </div>
        ))
      )}
    </section>
  );
}

export default Investigations;

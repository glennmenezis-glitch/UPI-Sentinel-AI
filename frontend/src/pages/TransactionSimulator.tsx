import { useState } from "react";
import { createTransaction } from "../api";

function TransactionSimulator() {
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
    } catch (error) {
      setSimulationError(
        error instanceof Error ? error.message : "Transaction analysis failed",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="panel">
      <h2>Transaction Simulator</h2>
      <p>Enter simulated UPI transaction details for AI fraud analysis.</p>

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
            simulationResult.reasons.map((reason: string, index: number) => (
              <p key={index}>• {reason}</p>
            ))
          ) : (
            <p>No suspicious activity detected.</p>
          )}
        </div>
      )}
    </section>
  );
}

export default TransactionSimulator;

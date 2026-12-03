import { useEffect, useState } from "react";
import { getAlerts } from "../api";

function FraudAlerts() {
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    getAlerts()
      .then((data) => setAlerts(data))
      .catch((error) => console.error("Alerts error:", error));
  }, []);

  return (
    <section className="panel alerts-panel">
      <h2>Fraud Alerts</h2>
      <p>Suspicious transactions detected by UPI Sentinel AI</p>

      <p>Total Alerts: {alerts.length}</p>

      {alerts.length === 0 ? (
        <p>No fraud alerts detected.</p>
      ) : (
        alerts.map((alert) => (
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
  );
}

export default FraudAlerts;

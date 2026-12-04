import { useEffect, useState } from "react";
import NetworkGraph from "../NetworkGraph";
import { getNetwork, getTransactions } from "../api";

function NetworkAnalysis() {
  const [network, setNetwork] = useState<any>({
    total_accounts: 0,
    total_connections: 0,
    suspicious_accounts: [],
    suspicious_distribution_accounts: [],
    suspicious_cycles: [],
    multi_hop_flows: [],
  });

  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    getNetwork()
      .then((data) => setNetwork(data))
      .catch((error) => console.error("Network error:", error));

    getTransactions()
      .then((data) => setTransactions(data))
      .catch((error) => console.error("Transactions error:", error));
  }, []);

  return (
    <>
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
        <h2>Fraud Network Visualization</h2>
        <p>
          Visual representation of transaction connections between accounts. Red
          nodes indicate suspicious accounts.
        </p>

        <NetworkGraph
          transactions={transactions}
          suspiciousAccounts={network.suspicious_accounts}
        />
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
        <h2>Suspicious Distribution Accounts</h2>
        <p>Accounts sending money to multiple different accounts</p>

        {network.suspicious_distribution_accounts.length === 0 ? (
          <p>No suspicious distribution accounts detected.</p>
        ) : (
          network.suspicious_distribution_accounts.map(
            (account: any, index: number) => (
              <div className="transaction" key={index}>
                <div>
                  <strong>{account.account}</strong>
                  <small>{account.reason}</small>
                </div>

                <span className="risk high">
                  {account.outgoing_connections} Connections
                </span>
              </div>
            ),
          )
        )}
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
        <h2>Multi-Hop Transaction Flows</h2>
        <p>Sequential transfers through multiple accounts within 24 hours</p>

        {network.multi_hop_flows.length === 0 ? (
          <p>No multi-hop transaction flows detected.</p>
        ) : (
          network.multi_hop_flows.map((flow: any, index: number) => (
            <div className="transaction" key={index}>
              <div>
                <strong>Flow {index + 1}</strong>
                <small>{flow.account_path.join(" → ")}</small>
                <small>{flow.reason}</small>
              </div>

              <span className="risk high">{flow.hops} Hops</span>
            </div>
          ))
        )}
      </section>
    </>
  );
}

export default NetworkAnalysis;

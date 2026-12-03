import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

type NetworkGraphProps = {
  transactions: any[];
  suspiciousAccounts: any[];
};

function NetworkGraph({ transactions, suspiciousAccounts }: NetworkGraphProps) {
  const { nodes, edges } = useMemo(() => {
    const accounts = new Set<string>();
    const edgeMap = new Map<string, Edge>();

    transactions.forEach((txn) => {
      const sender = txn.sender_id;
      const receiver = txn.receiver_id;

      if (!sender || !receiver) return;

      accounts.add(sender);
      accounts.add(receiver);

      const pairKey = JSON.stringify([sender, receiver]);

      if (!edgeMap.has(pairKey)) {
        edgeMap.set(pairKey, {
          id: `edge-${edgeMap.size}`,
          source: sender,
          target: receiver,
          label: `₹${Number(txn.amount).toLocaleString("en-IN")}`,
          animated: true,
          style: { stroke: "#34d399", strokeWidth: 2 },
          labelStyle: { fill: "#e5e7eb" },
        });
      }
    });

    const accountList = Array.from(accounts);

    const suspicious = new Set(
      suspiciousAccounts.map((account) => account.account),
    );

    const graphNodes: Node[] = accountList.map((account, index) => {
      const angle = (2 * Math.PI * index) / accountList.length;

      return {
        id: account,
        position: {
          x: 300 + 220 * Math.cos(angle),
          y: 200 + 160 * Math.sin(angle),
        },
        data: { label: account },
        style: {
          background: suspicious.has(account) ? "#7f1d1d" : "#134e4a",
          color: "#ffffff",
          border: suspicious.has(account)
            ? "2px solid #ef4444"
            : "2px solid #34d399",
          borderRadius: "10px",
          padding: "12px",
          fontWeight: "bold",
        },
      };
    });

    return {
      nodes: graphNodes,
      edges: Array.from(edgeMap.values()),
    };
  }, [transactions, suspiciousAccounts]);

  if (transactions.length === 0) {
    return <p>No transaction network data available yet.</p>;
  }

  return (
    <div style={{ width: "100%", height: "500px" }}>
      <ReactFlow nodes={nodes} edges={edges} fitView colorMode="dark">
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

export default NetworkGraph;

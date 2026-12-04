import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  MarkerType,
  type Node,
  type Edge,
} from "@xyflow/react";
import dagre from "@dagrejs/dagre";

import "@xyflow/react/dist/style.css";

type NetworkGraphProps = {
  transactions: any[];
  suspiciousAccounts: any[];
};

const NODE_WIDTH = 160;
const NODE_HEIGHT = 60;

function NetworkGraph({ transactions, suspiciousAccounts }: NetworkGraphProps) {
  const { nodes, edges } = useMemo(() => {
    const accounts = new Set<string>();

    const edgeMap = new Map<
      string,
      { sender: string; receiver: string; amount: number; count: number }
    >();

    transactions.forEach((txn) => {
      const sender = txn.sender_id;
      const receiver = txn.receiver_id;

      if (!sender || !receiver) return;

      accounts.add(sender);
      accounts.add(receiver);

      const pairKey = JSON.stringify([sender, receiver]);
      const amount = Number(txn.amount) || 0;

      if (edgeMap.has(pairKey)) {
        const existing = edgeMap.get(pairKey)!;
        existing.amount += amount;
        existing.count += 1;
      } else {
        edgeMap.set(pairKey, {
          sender,
          receiver,
          amount,
          count: 1,
        });
      }
    });

    const suspicious = new Set(
      suspiciousAccounts.map((account) => account.account),
    );

    const graph = new dagre.graphlib.Graph();

    graph.setDefaultEdgeLabel(() => ({}));

    graph.setGraph({
      rankdir: "LR",
      nodesep: 70,
      ranksep: 120,
      marginx: 40,
      marginy: 40,
    });

    accounts.forEach((account) => {
      graph.setNode(account, {
        width: NODE_WIDTH,
        height: NODE_HEIGHT,
      });
    });

    edgeMap.forEach((edge) => {
      graph.setEdge(edge.sender, edge.receiver);
    });

    dagre.layout(graph);

    const graphNodes: Node[] = Array.from(accounts).map((account) => {
      const position = graph.node(account);
      const isSuspicious = suspicious.has(account);

      return {
        id: account,
        position: {
          x: position.x - NODE_WIDTH / 2,
          y: position.y - NODE_HEIGHT / 2,
        },
        data: { label: account },
        style: {
          width: NODE_WIDTH,
          height: NODE_HEIGHT,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: isSuspicious ? "#7f1d1d" : "#172554",
          color: "#ffffff",
          border: isSuspicious ? "2px solid #ef4444" : "2px solid #3b82f6",
          borderRadius: "12px",
          padding: "10px",
          fontWeight: "600",
          fontSize: "13px",
          boxShadow: isSuspicious
            ? "0 0 12px rgba(239,68,68,0.35)"
            : "0 0 8px rgba(59,130,246,0.2)",
        },
      };
    });

    const graphEdges: Edge[] = Array.from(edgeMap.values()).map(
      (edge, index) => {
        const isSuspicious =
          suspicious.has(edge.sender) || suspicious.has(edge.receiver);

        const edgeColor = isSuspicious ? "#ef4444" : "#38bdf8";

        return {
          id: `edge-${index}`,
          source: edge.sender,
          target: edge.receiver,
          type: "smoothstep",
          label: `₹${edge.amount.toLocaleString("en-IN")} (${edge.count})`,
          animated: true,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: edgeColor,
          },
          style: {
            stroke: edgeColor,
            strokeWidth: isSuspicious ? 3 : 2,
          },
          labelStyle: {
            fill: "#e2e8f0",
            fontSize: 11,
            fontWeight: 600,
          },
          labelBgStyle: {
            fill: "#0f172a",
            fillOpacity: 0.9,
          },
        };
      },
    );

    return {
      nodes: graphNodes,
      edges: graphEdges,
    };
  }, [transactions, suspiciousAccounts]);

  if (transactions.length === 0) {
    return <p>No transaction network data available yet.</p>;
  }

  return (
    <div style={{ width: "100%" }}>
      <div style={{ width: "100%" }}>
        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginBottom: "16px",
            padding: "12px 16px",
            background: "#0f172a",
            borderRadius: "10px",
            border: "1px solid #334155",
          }}
        >
          <span style={{ color: "#93c5fd" }}>🔵 Normal Account</span>
          <span style={{ color: "#fca5a5" }}>🔴 Suspicious Account</span>
        </div>

        <div style={{ width: "100%", height: "600px" }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            colorMode="dark"
            panOnScroll
            panOnScrollMode="vertical"
            zoomOnScroll={false}
          >
            <Background color="#334155" gap={20} />
            <Controls />
            <MiniMap
              nodeColor={(node) =>
                suspiciousAccounts.some(
                  (account) => account.account === node.id,
                )
                  ? "#ef4444"
                  : "#3b82f6"
              }
            />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}

export default NetworkGraph;

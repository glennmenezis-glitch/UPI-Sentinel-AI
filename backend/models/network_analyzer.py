
import networkx as nx
from datetime import datetime, timedelta

def analyze_network(connection):

    graph = nx.DiGraph()

    cursor = connection.cursor()

    cursor.execute("""
        SELECT sender_id, receiver_id, amount, transaction_time
        FROM transactions
        ORDER BY transaction_time ASC
    """)

    transactions = cursor.fetchall()

    transaction_records = []

    for transaction in transactions:
        sender = transaction["sender_id"].strip()
        receiver = transaction["receiver_id"].strip()
        amount = float(transaction["amount"])
        transaction_time = transaction["transaction_time"]

        # Preserve individual transactions for multi-hop analysis
        transaction_records.append({
            "sender": sender,
            "receiver": receiver,
            "amount": amount,
            "transaction_time": transaction_time
        })

        # Maintain the existing network graph
        if graph.has_edge(sender, receiver):
            graph[sender][receiver]["amount"] += amount
            graph[sender][receiver]["transaction_count"] += 1
        else:
            graph.add_edge(
                sender,
                receiver,
                amount=amount,
                transaction_count=1
            )

    # Detect collection accounts
    suspicious_accounts = []

    for account in graph.nodes():
        incoming = graph.in_degree(account)

        if incoming >= 3:
            suspicious_accounts.append({
                "account": account,
                "incoming_connections": incoming,
                "reason": "Receives money from multiple accounts"
            })

    # Detect distribution accounts
    suspicious_distribution_accounts = []

    for account in graph.nodes():
        outgoing = graph.out_degree(account)

        if outgoing >= 3:
            suspicious_distribution_accounts.append({
                "account": account,
                "outgoing_connections": outgoing,
                "reason": "Sends money to multiple accounts"
            })
    # Detect potential multi-hop transaction flows
    multi_hop_flows = []

    for first in transaction_records:

        chain = [
            first["sender"],
            first["receiver"]
        ]

        current_account = first["receiver"]
        previous_time = datetime.fromisoformat(
            first["transaction_time"]
        )

        for transaction in transaction_records:

            if transaction["sender"] != current_account:
                continue

            next_time = datetime.fromisoformat(
                transaction["transaction_time"]
            )

            if next_time <= previous_time:
                continue

            if next_time - previous_time > timedelta(hours=24):
                continue

            if transaction["receiver"] in chain:
                continue

            chain.append(transaction["receiver"])
            current_account = transaction["receiver"]
            previous_time = next_time

        if len(chain) >= 4:
            multi_hop_flows.append({
                "account_path": chain,
                "hops": len(chain) - 1,
                "reason": "Sequential transfers through multiple accounts within 24 hours"
            })
    # Detect circular transaction patterns
    suspicious_cycles = list(nx.simple_cycles(graph))

    return {
        "total_accounts": graph.number_of_nodes(),
        "total_connections": graph.number_of_edges(),
        "suspicious_accounts": suspicious_accounts,
        "suspicious_distribution_accounts": suspicious_distribution_accounts,
        "suspicious_cycles": suspicious_cycles,
        "multi_hop_flows": multi_hop_flows
    }

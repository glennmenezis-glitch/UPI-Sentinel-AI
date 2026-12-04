import networkx as nx


def analyze_network(connection):

    graph = nx.DiGraph()

    cursor = connection.cursor()

    cursor.execute("""
        SELECT sender_id, receiver_id, amount
        FROM transactions
    """)

    transactions = cursor.fetchall()

    for transaction in transactions:
        sender = transaction["sender_id"].strip()
        receiver = transaction["receiver_id"].strip()
        amount = float(transaction["amount"])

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

    # Detect circular transaction patterns
    suspicious_cycles = list(nx.simple_cycles(graph))

    return {
        "total_accounts": graph.number_of_nodes(),
        "total_connections": graph.number_of_edges(),
        "suspicious_accounts": suspicious_accounts,
        "suspicious_distribution_accounts": suspicious_distribution_accounts,
        "suspicious_cycles": suspicious_cycles
    }
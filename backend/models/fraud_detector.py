
from datetime import datetime, timedelta
from models.ml_detector import detect_anomaly


def analyze_transaction(amount, sender_id, receiver_id, connection):

    risk_score = 0
    reasons = []

    now = datetime.now()

    cursor = connection.cursor()

    # Calculate sender's historical average transaction amount
    cursor.execute("""
        SELECT AVG(amount)
        FROM transactions
        WHERE sender_id = ?
    """, (sender_id,))

    average_amount = cursor.fetchone()[0]

    if average_amount is None or average_amount <= 0:
        amount_ratio = 1.0
    else:
        amount_ratio = amount / average_amount
        
    # Rule 1: Check transaction amount
    if amount > 10000:
        risk_score += 40
        reasons.append("Unusually large transaction amount")

    # Rule 2: Check whether recipient is new
    cursor.execute("""
        SELECT COUNT(*) FROM transactions
        WHERE sender_id = ? AND receiver_id = ?
    """, (sender_id, receiver_id))

    recipient_count = cursor.fetchone()[0]
    new_recipient = int(recipient_count == 0)

    if new_recipient:
        risk_score += 30
        reasons.append("First transaction to this recipient")

    # Rule 3: Check transaction frequency
    five_minutes_ago = (
        now - timedelta(minutes=5)
    ).isoformat()

    cursor.execute("""
        SELECT COUNT(*) FROM transactions
        WHERE sender_id = ?
        AND transaction_time >= ?
    """, (sender_id, five_minutes_ago))

    transaction_count = cursor.fetchone()[0]

    if transaction_count >= 3:
        risk_score += 30
        reasons.append("Frequent transactions detected")

    # Rule 4: Isolation Forest anomaly detection
    ml_result = detect_anomaly(
        amount,
        now.hour,
        transaction_count,
        new_recipient,
        amount_ratio
    )

    if ml_result["is_anomaly"]:
        risk_score += 30
        reasons.append("AI detected an unusual transaction pattern")

    # Keep risk score between 0 and 100
    risk_score = min(risk_score, 100)

    # Determine final risk level
       
    if risk_score >= 60:
        risk_level = "High"
        action = "FLAG_FOR_REVIEW"

    elif risk_score >= 30:
        risk_level = "Medium"
        action = "REQUEST_CONFIRMATION"

    else:
        risk_level = "Low"
        action = "ALLOW_SIMULATION"

    return {
        "risk_score": risk_score,
        "risk_level": risk_level,
        "action": action,
        "reasons": reasons,

        "amount_analysis": {
            "transaction_amount": amount,
            "average_amount": round(float(average_amount), 2)
                if average_amount is not None else 0,
            "amount_ratio": round(float(amount_ratio), 2)
        },

        "ml_analysis": ml_result
    }
import joblib
import numpy as np
from pathlib import Path

MODEL_PATH = Path(__file__).resolve().parent / "isolation_forest_scaled.pkl"

model = joblib.load(MODEL_PATH)
print("Loaded ML model:", MODEL_PATH.name)


def detect_anomaly(
    amount,
    hour,
    transactions_last_5m,
    new_recipient,
    amount_ratio
):

    features = np.array([[
        amount,
        hour,
        transactions_last_5m,
        new_recipient,
        amount_ratio
    ]])

    prediction = model.predict(features)[0]
    anomaly_score = model.decision_function(features)[0]

    return {
        "is_anomaly": bool(prediction == -1),
        "anomaly_score": round(float(anomaly_score), 4)
    }
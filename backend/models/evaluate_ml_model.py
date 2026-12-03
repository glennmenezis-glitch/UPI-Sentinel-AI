
import numpy as np
import joblib
from pathlib import Path

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix
)


def evaluate_model():

    # Load the scaled Isolation Forest model
    model_path = Path(__file__).resolve().parent / "isolation_forest_scaled.pkl"
    model = joblib.load(model_path)

    rng = np.random.default_rng(2026)

    # Generate normal transactions
    normal_count = 2000

    normal_data = np.column_stack((
        rng.lognormal(7, 0.8, normal_count),
        rng.integers(6, 23, normal_count),
        rng.poisson(0.5, normal_count),
        rng.choice([0, 1], normal_count, p=[0.85, 0.15])
    ))

    # Generate four suspicious patterns
    patterns_per_type = 150

    large_transactions = np.column_stack((
        rng.lognormal(10.5, 0.5, patterns_per_type),
        rng.integers(6, 23, patterns_per_type),
        rng.poisson(0.5, patterns_per_type),
        rng.choice([0, 1], patterns_per_type, p=[0.85, 0.15])
    ))

    night_transactions = np.column_stack((
        rng.lognormal(7, 0.8, patterns_per_type),
        rng.integers(0, 6, patterns_per_type),
        rng.poisson(0.5, patterns_per_type),
        rng.choice([0, 1], patterns_per_type, p=[0.85, 0.15])
    ))

    frequent_transactions = np.column_stack((
        rng.lognormal(7, 0.8, patterns_per_type),
        rng.integers(6, 23, patterns_per_type),
        rng.poisson(7, patterns_per_type),
        rng.choice([0, 1], patterns_per_type, p=[0.85, 0.15])
    ))

    new_recipient_transactions = np.column_stack((
        rng.lognormal(7, 0.8, patterns_per_type),
        rng.integers(6, 23, patterns_per_type),
        rng.poisson(0.5, patterns_per_type),
        np.ones(patterns_per_type)
    ))

    suspicious_data = np.vstack((
        large_transactions,
        night_transactions,
        frequent_transactions,
        new_recipient_transactions
    ))

    # Combine test data
    X_test = np.vstack((normal_data, suspicious_data))

    y_test = np.concatenate((
        np.zeros(normal_count),
        np.ones(len(suspicious_data))
    ))

    # Predict anomalies
    predictions = model.predict(X_test)
    y_pred = np.where(predictions == -1, 1, 0)

    # Calculate metrics
    matrix = confusion_matrix(y_test, y_pred, labels=[0, 1])

    patterns = {
        "Large Amount": (0, 150),
        "Unusual Hours": (150, 300),
        "High Frequency": (300, 450),
        "New Recipient": (450, 600)
    }

    pattern_results = []

    for name, (start, end) in patterns.items():
        start += normal_count
        end += normal_count

        detected = int(np.sum(y_pred[start:end] == 1))
        total = end - start

        pattern_results.append({
            "pattern": name,
            "detected": detected,
            "total": total,
            "detection_rate": round(detected / total * 100, 2)
        })

    return {
        "total_samples": int(len(X_test)),
        "normal_samples": normal_count,
        "suspicious_samples": int(len(suspicious_data)),
        "accuracy": round(accuracy_score(y_test, y_pred) * 100, 2),
        "precision": round(precision_score(y_test, y_pred, zero_division=0) * 100, 2),
        "recall": round(recall_score(y_test, y_pred, zero_division=0) * 100, 2),
        "f1_score": round(f1_score(y_test, y_pred, zero_division=0) * 100, 2),
        "confusion_matrix": matrix.tolist(),
        "pattern_results": pattern_results,
        "evaluation_type": "Synthetic test data"
    }


if __name__ == "__main__":
    results = evaluate_model()

    print("\n===== ML MODEL EVALUATION =====")
    for key, value in results.items():
        print(f"{key}: {value}")

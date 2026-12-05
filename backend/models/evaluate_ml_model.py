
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

    model_path = Path(__file__).resolve().parent / "isolation_forest_scaled.pkl"
    model = joblib.load(model_path)

    rng = np.random.default_rng(2026)

    # Generate transaction data using simulated sender profiles
    def generate_transactions(count, pattern="normal"):

        # Simulate different sender spending profiles
        sender_averages = rng.lognormal(
            mean=7,
            sigma=0.8,
            size=count
        )

        amount_ratios = rng.lognormal(
            mean=0,
            sigma=0.35,
            size=count
        )

        hours = rng.choice(
            np.arange(24),
            size=count,
            p=np.array([
                1, 1, 1, 1, 1, 2,
                4, 7, 9, 10, 10, 10,
                10, 10, 10, 10, 9, 8,
                7, 6, 5, 4, 3, 2
            ]) / np.array([
                1, 1, 1, 1, 1, 2,
                4, 7, 9, 10, 10, 10,
                10, 10, 10, 10, 9, 8,
                7, 6, 5, 4, 3, 2
            ]).sum()
        )

        frequency = rng.poisson(0.5, size=count)
        new_recipient = rng.choice(
            [0, 1], size=count, p=[0.85, 0.15]
        )

        if pattern == "large_amount":
            amount_ratios = rng.lognormal(
                mean=1.5, sigma=0.2, size=count
            )

        elif pattern == "unusual_hours":
            hours = rng.integers(0, 6, size=count)

        elif pattern == "high_frequency":
            frequency = rng.poisson(7, size=count)

        elif pattern == "new_recipient":
            new_recipient = np.ones(count)

        elif pattern == "combined_amount_hours":
            amount_ratios = rng.lognormal(
                mean=1.5, sigma=0.2, size=count
            )
            hours = rng.integers(0, 6, size=count)

        elif pattern == "combined_amount_frequency":
            amount_ratios = rng.lognormal(
                mean=1.5, sigma=0.2, size=count
            )
            frequency = rng.poisson(7, size=count)

        elif pattern == "combined_all":
            amount_ratios = rng.lognormal(
                mean=1.5, sigma=0.2, size=count
            )
            hours = rng.integers(0, 6, size=count)
            frequency = rng.poisson(7, size=count)
            new_recipient = np.ones(count)

        amounts = sender_averages * amount_ratios

        return np.column_stack((
            amounts,
            hours,
            frequency,
            new_recipient,
            amount_ratios
        ))

    # Generate normal transactions
    normal_count = 2000
    normal_data = generate_transactions(normal_count)

    # Generate suspicious scenarios
    patterns = {
    "Large Amount": "large_amount",
    "Unusual Hours": "unusual_hours",
    "High Frequency": "high_frequency",
    "New Recipient": "new_recipient",
    "Amount + Unusual Hours": "combined_amount_hours",
    "Amount + High Frequency": "combined_amount_frequency",
    "All Combined": "combined_all"
    }

    patterns_per_type = 150

    suspicious_groups = []
    pattern_results = []

    for name, pattern in patterns.items():
        suspicious_groups.append(
            generate_transactions(patterns_per_type, pattern)
        )

    suspicious_data = np.vstack(suspicious_groups)

    # Combine test data
    X_test = np.vstack((normal_data, suspicious_data))

    y_test = np.concatenate((
        np.zeros(normal_count),
        np.ones(len(suspicious_data))
    ))

    # Predict anomalies
    predictions = model.predict(X_test)
    y_pred = np.where(predictions == -1, 1, 0)

    # Calculate pattern detection rates
    for index, name in enumerate(patterns):

        start = normal_count + index * patterns_per_type
        end = start + patterns_per_type

        detected = int(np.sum(y_pred[start:end] == 1))

        pattern_results.append({
            "pattern": name,
            "detected": detected,
            "total": patterns_per_type,
            "detection_rate": round(
                detected / patterns_per_type * 100, 2
            )
        })

    # Calculate evaluation metrics
    matrix = confusion_matrix(
        y_test, y_pred, labels=[0, 1]
    )

    return {
        "total_samples": int(len(X_test)),
        "normal_samples": normal_count,
        "suspicious_samples": int(len(suspicious_data)),
        "accuracy": round(
            accuracy_score(y_test, y_pred) * 100, 2
        ),
        "precision": round(
            precision_score(y_test, y_pred, zero_division=0) * 100, 2
        ),
        "recall": round(
            recall_score(y_test, y_pred, zero_division=0) * 100, 2
        ),
        "f1_score": round(
            f1_score(y_test, y_pred, zero_division=0) * 100, 2
        ),
        "confusion_matrix": matrix.tolist(),
        "pattern_results": pattern_results,
        "evaluation_type": "Synthetic test data"
    }


if __name__ == "__main__":

    results = evaluate_model()

    print("\n===== ML MODEL EVALUATION =====")

    for key, value in results.items():
        print(f"{key}: {value}")


import numpy as np
import joblib
from pathlib import Path

from sklearn.ensemble import IsolationForest
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

# Generate synthetic normal transaction data
rng = np.random.default_rng(42)

amounts = rng.lognormal(mean=7, sigma=0.8, size=1000)
hour_weights = np.array([
    1, 1, 1, 1, 1, 2,
    4, 7, 9, 10, 10, 10,
    10, 10, 10, 10, 9, 8,
    7, 6, 5, 4, 3, 2
])

amount_ratios = rng.lognormal(
    mean=0,
    sigma=0.35,
    size=1000
)

hour_probabilities = hour_weights / hour_weights.sum()

hours = rng.choice(
    np.arange(24),
    size=1000,
    p=hour_probabilities
)
transactions_last_5m = rng.poisson(0.5, size=1000)
new_recipient = rng.choice(
    [0, 1], size=1000, p=[0.85, 0.15]
)

# Combine features
training_data = np.column_stack((
    amounts,
    hours,
    transactions_last_5m,
    new_recipient,
    amount_ratios
))

# Create a pipeline with feature scaling
model = Pipeline([
    ("scaler", StandardScaler()),
    ("isolation_forest", IsolationForest(
        n_estimators=200,
        contamination=0.03,
        random_state=42
    ))
])

# Train model
model.fit(training_data)

# Save as a separate model
MODEL_PATH = Path(__file__).resolve().parent / "isolation_forest_scaled.pkl"

joblib.dump(model, MODEL_PATH)

print("Scaled Isolation Forest model trained successfully!")
print("Training samples:", len(training_data))
print("Model saved at:", MODEL_PATH)


import numpy as np
import joblib
from pathlib import Path
from sklearn.ensemble import IsolationForest

# Generate synthetic normal transaction data
rng = np.random.default_rng(42)

amounts = rng.lognormal(mean=7, sigma=0.8, size=1000)
hours = rng.integers(6, 23, size=1000)
transactions_last_5m = rng.poisson(0.5, size=1000)
new_recipient = rng.choice([0, 1], size=1000, p=[0.85, 0.15])

# Combine all features
training_data = np.column_stack((
    amounts,
    hours,
    transactions_last_5m,
    new_recipient
))

# Create Isolation Forest model
model = IsolationForest(
    n_estimators=200,
    contamination=0.03,
    random_state=42
)

# Train the model
model.fit(training_data)

# Save the trained model
MODEL_PATH = Path(__file__).resolve().parent / "isolation_forest.pkl"

joblib.dump(model, MODEL_PATH)

print("Isolation Forest model trained successfully!")
print("Training samples:", len(training_data))
print("Model saved at:", MODEL_PATH)

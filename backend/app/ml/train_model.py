import joblib
import pandas as pd
from pathlib import Path

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

base_dir = Path(__file__).resolve().parent

model_path = base_dir / "model.pkl"
preprocessor_path = base_dir / "preprocessor.pkl"

# realistic dataset
data = pd.DataFrame({
    "income": [20000, 50000, 70000, 30000, 90000, 40000, 100000, 25000, 80000, 35000],
    "loan": [15000, 20000, 10000, 25000, 20000, 30000, 15000, 18000, 12000, 28000],
    "age": [25, 40, 50, 30, 45, 35, 60, 28, 55, 33],
    "credit_score": [600, 750, 800, 580, 780, 620, 820, 590, 790, 610],
    "default": [1, 0, 0, 1, 0, 1, 0, 1, 0, 1],
})

X = data[["income", "loan", "age", "credit_score"]]
y = data["default"]

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42
)

model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)

joblib.dump(model, model_path)
joblib.dump(scaler, preprocessor_path)

print("Model trained with real features")
from pathlib import Path

import joblib
import numpy as np
from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/predict", tags=["prediction"])

base_dir = Path(__file__).resolve().parent.parent / "ml"
model_path = base_dir / "model.pkl"
preprocessor_path = base_dir / "preprocessor.pkl"

if not model_path.exists() or not preprocessor_path.exists():
    raise RuntimeError("Model files are missing. Run train_model.py first.")

model = joblib.load(model_path)
scaler = joblib.load(preprocessor_path)


@router.post("/")
def predict_risk(data: dict):
    income = data.get("income")
    loan = data.get("loan")

    if income is None or loan is None:
        raise HTTPException(status_code=400, detail="Income and loan are required")

    input_data = np.array([[income, loan]])
    scaled_data = scaler.transform(input_data)

    prediction = model.predict(scaled_data)[0]
    probability = model.predict_proba(scaled_data)[0][1]

    if probability > 0.6:
        risk_level = "HIGH"
    elif probability > 0.3:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"

    return {
        "risk_level": risk_level,
        "probability": round(float(probability), 2),
        "prediction": int(prediction),
        "message": "ML risk prediction completed",
    }
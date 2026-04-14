from pathlib import Path
import joblib
import numpy as np
from fastapi import APIRouter

router = APIRouter(prefix="/predict", tags=["prediction"])

base_dir = Path(__file__).resolve().parent.parent / "ml"

model = joblib.load(base_dir / "model.pkl")
scaler = joblib.load(base_dir / "preprocessor.pkl")


@router.post("/")
def predict_risk(data: dict):
    income = data.get("income")
    loan = data.get("loan")
    age = data.get("age")
    credit_score = data.get("credit_score")

    input_data = np.array([[income, loan, age, credit_score]])
    scaled = scaler.transform(input_data)

    probability = model.predict_proba(scaled)[0][1]

    if probability > 0.6:
        risk = "HIGH"
    elif probability > 0.3:
        risk = "MEDIUM"
    else:
        risk = "LOW"

    # feature importance (EXPLANATION)
    importances = model.feature_importances_
    features = ["income", "loan", "age", "credit_score"]

    explanation = sorted(
        zip(features, importances),
        key=lambda x: x[1],
        reverse=True,
    )

    explanation_text = [
        f"{f} contributed {round(i*100,2)}%"
        for f, i in explanation
    ]

    return {
        "risk_level": risk,
        "probability": round(float(probability), 2),
        "explanation": explanation_text,
    }
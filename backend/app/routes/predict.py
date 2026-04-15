from pathlib import Path
import joblib
import numpy as np
from fastapi import APIRouter, Header, HTTPException
from app.services.data_loader import get_dataset_for_user

router = APIRouter(prefix="/predict", tags=["prediction"])

base_dir = Path(__file__).resolve().parent.parent / "ml"

model = joblib.load(base_dir / "model.pkl")
scaler = joblib.load(base_dir / "preprocessor.pkl")


def classify_risk(probability):
    if probability > 0.6:
        return "HIGH"
    if probability > 0.3:
        return "MEDIUM"
    return "LOW"


def generate_explanation():
    importances = model.feature_importances_
    features = ["income", "loan", "age", "credit_score"]

    explanation = sorted(
        zip(features, importances),
        key=lambda x: x[1],
        reverse=True,
    )

    return [f"{feature} contributed {round(score * 100, 2)}%" for feature, score in explanation]


@router.post("/")
def predict_risk(
    data: dict,
    x_user_email: str | None = Header(default=None),
):
    dataset, dataset_source = get_dataset_for_user(x_user_email)

    if dataset is None:
        raise HTTPException(
            status_code=400,
            detail="No dataset available for this admin. Please upload a CSV dataset first.",
        )

    income = data.get("income")
    loan = data.get("loan")
    age = data.get("age")
    credit_score = data.get("credit_score")

    input_data = np.array([[income, loan, age, credit_score]])
    scaled = scaler.transform(input_data)

    probability = model.predict_proba(scaled)[0][1]
    risk = classify_risk(probability)

    return {
        "risk_level": risk,
        "probability": round(float(probability), 2),
        "explanation": generate_explanation(),
        "dataset_available": True,
        "dataset_source": dataset_source,
        "dataset_rows": int(len(dataset)),
    }
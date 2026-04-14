from fastapi import APIRouter

router = APIRouter(prefix="/predict", tags=["prediction"])


@router.post("/")
def predict_risk(data: dict):
    income = data.get("income", 0)
    loan = data.get("loan", 0)

    risk_score = loan / (income + 1)

    if risk_score > 0.5:
        risk = "HIGH"
    elif risk_score > 0.2:
        risk = "MEDIUM"
    else:
        risk = "LOW"

    return {
        "risk_level": risk,
        "risk_score": round(risk_score, 2),
        "message": "Basic risk evaluation completed",
    }
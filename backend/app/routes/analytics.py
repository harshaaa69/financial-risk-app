from fastapi import APIRouter, Header, HTTPException
from app.services.data_loader import get_dataset_for_user

router = APIRouter(prefix="/analytics", tags=["analytics"])


def classify_risk(credit_score: int):
    if credit_score >= 750:
        return "LOW"
    if credit_score >= 650:
        return "MEDIUM"
    return "HIGH"


@router.get("/summary")
def analytics_summary(x_user_email: str | None = Header(default=None)):
    if not x_user_email:
        raise HTTPException(status_code=401, detail="User email missing")

    dataset, dataset_source = get_dataset_for_user(x_user_email)

    if dataset is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    working_dataset = dataset.copy()
    working_dataset["risk_level"] = working_dataset["credit_score"].apply(classify_risk)

    total_customers = int(len(working_dataset))
    avg_income = int(working_dataset["income"].mean())
    avg_credit_score = int(working_dataset["credit_score"].mean())

    high_risk = int((working_dataset["risk_level"] == "HIGH").sum())
    medium_risk = int((working_dataset["risk_level"] == "MEDIUM").sum())
    low_risk = int((working_dataset["risk_level"] == "LOW").sum())

    return {
        "total_customers": total_customers,
        "avg_income": avg_income,
        "avg_credit_score": avg_credit_score,
        "risk_distribution": {
            "high": high_risk,
            "medium": medium_risk,
            "low": low_risk,
        },
        "dataset_source": dataset_source,
    }
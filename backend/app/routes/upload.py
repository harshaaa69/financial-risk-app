from pathlib import Path
import shutil
import pandas as pd
from fastapi import APIRouter, File, Header, HTTPException, UploadFile
from app.services.data_loader import get_dataset_for_user

router = APIRouter(prefix="/upload", tags=["upload"])

base_dir = Path(__file__).resolve().parent.parent.parent
uploads_dir = base_dir / "uploads"


def get_safe_folder_name(email: str):
    return email.replace("@", "_at_").replace(".", "_")


@router.get("/dataset-status")
def dataset_status(x_user_email: str | None = Header(default=None)):
    if not x_user_email:
        raise HTTPException(status_code=401, detail="User email missing")

    dataset, dataset_source = get_dataset_for_user(x_user_email)

    if dataset is None:
        return {
            "dataset_available": False,
            "dataset_source": None,
            "dataset_rows": 0,
        }

    return {
        "dataset_available": True,
        "dataset_source": dataset_source,
        "dataset_rows": int(len(dataset)),
    }


@router.post("/dataset")
def upload_dataset(
    file: UploadFile = File(...),
    x_user_email: str | None = Header(default=None),
):
    if not x_user_email:
        raise HTTPException(status_code=401, detail="User email missing")

    if not file.filename or not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed")

    user_folder = uploads_dir / get_safe_folder_name(x_user_email)
    user_folder.mkdir(parents=True, exist_ok=True)

    file_path = user_folder / "dataset.csv"

    with file_path.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    try:
        dataset = pd.read_csv(file_path)
    except Exception:
        if file_path.exists():
            file_path.unlink()
        raise HTTPException(status_code=400, detail="Invalid CSV file")

    return {
        "message": "Dataset uploaded successfully",
        "dataset_available": True,
        "dataset_source": "uploaded",
        "dataset_rows": int(len(dataset)),
    }
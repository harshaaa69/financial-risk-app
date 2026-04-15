from pathlib import Path
import pandas as pd

base_dir = Path(__file__).resolve().parent.parent.parent
uploads_dir = base_dir / "uploads"


def get_safe_folder_name(email: str):
    return email.replace("@", "_at_").replace(".", "_")


def get_dataset_for_user(email: str):
    user_folder = uploads_dir / get_safe_folder_name(email)
    file_path = user_folder / "dataset.csv"

    if file_path.exists():
        try:
            uploaded_dataset = pd.read_csv(file_path)
            return uploaded_dataset, "uploaded"
        except Exception:
            return None, None

    return None, None
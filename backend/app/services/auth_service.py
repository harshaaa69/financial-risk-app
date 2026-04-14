from sqlalchemy.orm import Session

from app.models.admin import Admin
from app.core.security import hash_password, verify_password, create_token


def get_admin_by_email(db: Session, email: str):
    return db.query(Admin).filter(Admin.email == email).first()


def create_admin(db: Session, username: str, email: str, password: str):
    admin = Admin(
        username=username,
        email=email,
        hashed_password=hash_password(password),
    )
    db.add(admin)
    db.commit()
    db.refresh(admin)
    return admin


def authenticate(db: Session, email: str, password: str):
    admin = get_admin_by_email(db, email)
    if not admin:
        return None
    if not verify_password(password, admin.hashed_password):
        return None
    return admin


def build_response(admin: Admin):
    token = create_token(
        {
            "sub": admin.email,
            "id": admin.id,
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "username": admin.username,
        "email": admin.email,
    }
from sqlalchemy.orm import Session

from app.core.security import create_token, hash_password, verify_password
from app.models.admin import Admin


def get_admin_by_id(db: Session, admin_id: int):
    return db.query(Admin).filter(Admin.id == admin_id).first()


def get_admin_by_email(db: Session, email: str):
    return db.query(Admin).filter(Admin.email == email).first()


def get_admin_by_username(db: Session, username: str):
    return db.query(Admin).filter(Admin.username == username).first()


def create_admin(
    db: Session,
    username: str,
    email: str,
    password: str,
    bank_name: str,
    branch_name: str,
):
    admin = Admin(
        username=username,
        email=email,
        hashed_password=hash_password(password),
        bank_name=bank_name,
        branch_name=branch_name,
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
            "username": admin.username,
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "username": admin.username,
        "email": admin.email,
        "bank_name": admin.bank_name,
        "branch_name": admin.branch_name,
    }


def update_profile(
    db: Session,
    admin: Admin,
    username: str,
    email: str,
    bank_name: str,
    branch_name: str,
):
    admin.username = username
    admin.email = email
    admin.bank_name = bank_name
    admin.branch_name = branch_name
    db.commit()
    db.refresh(admin)
    return admin


def update_password(db: Session, admin: Admin, new_password: str):
    admin.hashed_password = hash_password(new_password)
    db.commit()
    db.refresh(admin)
    return admin


def reset_password_by_email(db: Session, email: str, new_password: str):
    admin = get_admin_by_email(db, email)
    if not admin:
        return None
    admin.hashed_password = hash_password(new_password)
    db.commit()
    db.refresh(admin)
    return admin
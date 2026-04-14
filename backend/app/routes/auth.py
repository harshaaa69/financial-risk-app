from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.auth import RegisterSchema, LoginSchema, AuthResponse
from app.services.auth_service import (
    create_admin,
    get_admin_by_email,
    authenticate,
    build_response,
)

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=AuthResponse)
def register(data: RegisterSchema, db: Session = Depends(get_db)):
    existing = get_admin_by_email(db, data.email)
    if existing:
        raise HTTPException(status_code=400, detail="Email already exists")

    admin = create_admin(db, data.username, data.email, data.password)
    return build_response(admin)


@router.post("/login", response_model=AuthResponse)
def login(data: LoginSchema, db: Session = Depends(get_db)):
    admin = authenticate(db, data.email, data.password)
    if not admin:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    return build_response(admin)
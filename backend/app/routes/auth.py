from fastapi import APIRouter, Depends, Header, HTTPException
from sqlalchemy.orm import Session

from app.core.security import decode_token, verify_password
from app.database import get_db
from app.schemas.auth import (
    AuthResponse,
    ForgotPasswordSchema,
    LoginSchema,
    PasswordUpdateSchema,
    ProfileUpdateSchema,
    RegisterSchema,
)
from app.services.auth_service import (
    authenticate,
    build_response,
    create_admin,
    get_admin_by_email,
    get_admin_by_id,
    get_admin_by_username,
    reset_password_by_email,
    update_password,
    update_profile,
)

router = APIRouter(prefix="/auth", tags=["auth"])


def get_current_admin(
    authorization: str = Header(default=None),
    db: Session = Depends(get_db),
):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Unauthorized")

    token = authorization.split(" ")[1]
    payload = decode_token(token)

    if not payload:
        raise HTTPException(status_code=401, detail="Invalid token")

    admin_id = payload.get("id")
    admin = get_admin_by_id(db, admin_id)

    if not admin:
        raise HTTPException(status_code=401, detail="Admin not found")

    return admin


@router.post("/register", response_model=AuthResponse)
def register(data: RegisterSchema, db: Session = Depends(get_db)):
    existing_email = get_admin_by_email(db, data.email)
    if existing_email:
        raise HTTPException(status_code=400, detail="Email already exists")

    existing_username = get_admin_by_username(db, data.username)
    if existing_username:
        raise HTTPException(status_code=400, detail="Username already exists")

    admin = create_admin(
        db=db,
        username=data.username,
        email=data.email,
        password=data.password,
        bank_name=data.bank_name,
        branch_name=data.branch_name,
    )
    return build_response(admin)


@router.post("/login", response_model=AuthResponse)
def login(data: LoginSchema, db: Session = Depends(get_db)):
    admin = authenticate(db, data.email, data.password)
    if not admin:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return build_response(admin)


@router.get("/me", response_model=AuthResponse)
def get_me(current_admin=Depends(get_current_admin)):
    return build_response(current_admin)


@router.put("/profile", response_model=AuthResponse)
def edit_profile(
    data: ProfileUpdateSchema,
    db: Session = Depends(get_db),
    current_admin=Depends(get_current_admin),
):
    email_owner = get_admin_by_email(db, data.email)
    if email_owner and email_owner.id != current_admin.id:
        raise HTTPException(status_code=400, detail="Email already exists")

    username_owner = get_admin_by_username(db, data.username)
    if username_owner and username_owner.id != current_admin.id:
        raise HTTPException(status_code=400, detail="Username already exists")

    admin = update_profile(
        db=db,
        admin=current_admin,
        username=data.username,
        email=data.email,
        bank_name=data.bank_name,
        branch_name=data.branch_name,
    )
    return build_response(admin)


@router.put("/change-password")
def change_password(
    data: PasswordUpdateSchema,
    db: Session = Depends(get_db),
    current_admin=Depends(get_current_admin),
):
    if not verify_password(data.current_password, current_admin.hashed_password):
        raise HTTPException(status_code=400, detail="Current password is incorrect")

    update_password(db, current_admin, data.new_password)
    return {"message": "Password updated successfully"}


@router.post("/forgot-password")
def forgot_password(data: ForgotPasswordSchema, db: Session = Depends(get_db)):
    admin = reset_password_by_email(db, data.email, data.new_password)
    if not admin:
        raise HTTPException(status_code=404, detail="Email not found")
    return {"message": "Password reset successfully"}
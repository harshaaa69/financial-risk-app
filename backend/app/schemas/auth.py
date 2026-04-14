from pydantic import BaseModel, EmailStr


class RegisterSchema(BaseModel):
    username: str
    email: EmailStr
    password: str
    bank_name: str
    branch_name: str


class LoginSchema(BaseModel):
    email: EmailStr
    password: str


class AuthResponse(BaseModel):
    access_token: str
    token_type: str
    username: str
    email: EmailStr
    bank_name: str
    branch_name: str


class ProfileUpdateSchema(BaseModel):
    username: str
    email: EmailStr
    bank_name: str
    branch_name: str


class PasswordUpdateSchema(BaseModel):
    current_password: str
    new_password: str


class ForgotPasswordSchema(BaseModel):
    email: EmailStr
    new_password: str

from pydantic import BaseModel, EmailStr, Field, field_validator
from uuid import UUID


class RegisterRequest(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)

    @field_validator("name")
    @classmethod
    def validate_name(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Name cannot be empty")
        return value

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        if not any(not char.isalnum() and not char.isspace() for char in value):
            raise ValueError("Password must contain a special character")
        return value


class UserResponse(BaseModel):
    id: UUID
    name: str
    email: EmailStr


class RegisterResponse(BaseModel):
    message: str
    user: UserResponse
class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
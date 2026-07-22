from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime


class UserBase(BaseModel):
    name: str
    email: EmailStr
    college: Optional[str] = None
    cgpa: Optional[float] = None
    skills: List[str] = []
    preferred_roles: List[str] = []
    location: Optional[str] = None


class UserCreate(UserBase):
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    name: Optional[str] = None
    college: Optional[str] = None
    cgpa: Optional[float] = None
    skills: Optional[List[str]] = None
    preferred_roles: Optional[List[str]] = None
    location: Optional[str] = None


class UserResponse(UserBase):
    id: int
    resume_path: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

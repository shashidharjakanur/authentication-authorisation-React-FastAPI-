from typing import Literal, TypedDict

from pydantic import BaseModel, ConfigDict


class UserRecord(TypedDict):
    username: str
    full_name: str
    role: str
    password_hash: str


class UserPublicData(TypedDict):
    username: str
    full_name: str
    role: str


class LoginRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    username: str
    password: str


class UserResponse(BaseModel):
    model_config = ConfigDict(frozen=True)

    username: str
    full_name: str
    role: str


class TokenResponse(BaseModel):
    model_config = ConfigDict(frozen=True)

    access_token: str
    token_type: Literal["bearer"] = "bearer"
    expires_in: int
    user: UserResponse

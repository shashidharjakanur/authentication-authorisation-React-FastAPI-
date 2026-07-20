from datetime import UTC, datetime, timedelta
import hashlib
import json
from pathlib import Path
from typing import cast

import jwt
from fastapi import HTTPException, status
from jwt import ExpiredSignatureError, InvalidTokenError

from .config import settings
from .models import UserPublicData, UserRecord

BASE_DIR = Path(__file__).resolve().parent.parent
USERS_FILE = BASE_DIR / "data" / "users.json"
type RoleCollection = frozenset[str] | set[str]

def load_users() -> list[UserRecord]:
    with USERS_FILE.open("r", encoding="utf-8") as file:
        return cast(list[UserRecord], json.load(file))


def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode("utf-8")).hexdigest()


def build_user_response(user: UserRecord) -> UserPublicData:
    return {
        "username": user["username"],
        "full_name": user["full_name"],
        "role": user["role"],
    }


def authenticate_user(username: str, password: str) -> UserRecord:
    password_hash = hash_password(password)

    for user in load_users():
        if user["username"] == username and user["password_hash"] == password_hash:
            return user

    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Authentication failed. Invalid username or password.",
    )


def create_access_token(user: UserRecord) -> tuple[str, int]:
    expires_in = settings.access_token_expire_minutes * 60
    issued_at = datetime.now(UTC)
    expires_at = issued_at + timedelta(seconds=expires_in)
    public_user = build_user_response(user)
    payload = {
        "sub": public_user["username"],
        "full_name": public_user["full_name"],
        "role": public_user["role"],
        "iat": issued_at,
        "exp": expires_at,
    }
    token = jwt.encode(
        payload,
        settings.jwt_secret_key,
        algorithm=settings.jwt_algorithm,
    )
    return token, expires_in


def decode_access_token(token: str) -> UserPublicData:
    try:
        payload = cast(
            dict[str, str],
            jwt.decode(
                token,
                settings.jwt_secret_key,
                algorithms=[settings.jwt_algorithm],
            ),
        )
    except ExpiredSignatureError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication failed. Access token has expired.",
        ) from error
    except InvalidTokenError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication failed. Invalid access token.",
        ) from error

    required_fields = ("sub", "full_name", "role")
    if any(field not in payload for field in required_fields):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication failed. Invalid access token.",
        )

    return {
        "username": payload["sub"],
        "full_name": payload["full_name"],
        "role": payload["role"],
    }


def authorize_user(user: UserPublicData, allowed_roles: RoleCollection) -> UserPublicData:
    if user["role"] not in allowed_roles:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Authorization failed. You do not have permission to access this resource.",
        )

    return user

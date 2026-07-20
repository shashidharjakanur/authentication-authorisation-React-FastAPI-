from typing import Annotated

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from .auth import (
    authenticate_user,
    authorize_user,
    build_user_response,
    create_access_token,
    decode_access_token,
)
from .config import settings
from .models import LoginRequest, TokenResponse, UserPublicData, UserResponse

app = FastAPI(title=settings.app_name)
security = HTTPBearer()
ADMIN_ROLES = frozenset({"admin"})

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_current_user(
    credentials: Annotated[HTTPAuthorizationCredentials, Depends(security)],
) -> UserPublicData:
    return decode_access_token(credentials.credentials)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/auth/login", response_model=TokenResponse)
def login(payload: LoginRequest) -> TokenResponse:
    user = authenticate_user(payload.username, payload.password)
    token, expires_in = create_access_token(user)

    return TokenResponse(
        access_token=token,
        expires_in=expires_in,
        user=UserResponse(**build_user_response(user)),
    )


@app.get("/auth/me", response_model=UserResponse)
def read_current_user(
    user: Annotated[UserPublicData, Depends(get_current_user)],
) -> UserResponse:
    return UserResponse(**user)


@app.get("/auth/admin")
def admin_only(
    user: Annotated[UserPublicData, Depends(get_current_user)],
) -> dict[str, str]:
    authorized_user = authorize_user(user, ADMIN_ROLES)
    return {
        "message": f"Authorization successful for {authorized_user['username']}.",
    }

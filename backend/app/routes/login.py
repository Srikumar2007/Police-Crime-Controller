from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from .. import crud, schemas
from ..auth import verify_password, create_access_token, get_current_user
from ..models import User

router = APIRouter()

def _build_login_response(user):
    access_token = create_access_token(data={"sub": user.username})
    return {
        "token": access_token,
        "officer": {
            "name": user.username,
            "role": user.role,
        },
    }

@router.post("/auth/login")
def login(request: schemas.LoginRequest, db: Session = Depends(get_db)):
    user = crud.get_user(db, username=request.username)
    if not user or not verify_password(request.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return _build_login_response(user)

@router.post("/auth/register")
def register(payload: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, username=payload.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    new_user = crud.create_user(db=db, user=payload)
    resp = _build_login_response(new_user)
    resp["message"] = "User registered successfully"
    return resp

@router.get("/auth/me")
def get_me(current_user: User = Depends(get_current_user)):
    return {
        "user_id": current_user.user_id,
        "username": current_user.username,
        "role": current_user.role,
    }

@router.post("/auth/change-password")
def change_password(
    payload: schemas.ChangePasswordRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not verify_password(payload.old_password, current_user.password_hash):
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    crud.update_user_password(db, current_user.user_id, payload.new_password)
    return {"message": "Password changed successfully"}

# Legacy routes (keep for backward compatibility)
@router.post("/login", response_model=schemas.Token)
def login_legacy(request: schemas.LoginRequest, db: Session = Depends(get_db)):
    user = crud.get_user(db, username=request.username)
    if not user or not verify_password(request.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/register")
def register_legacy(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    crud.create_user(db=db, user=user)
    return {"message": "User registered successfully"}

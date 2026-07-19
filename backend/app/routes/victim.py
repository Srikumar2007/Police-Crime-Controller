from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from .. import crud, schemas
from ..auth import get_current_user

router = APIRouter()

@router.post("/victim", response_model=schemas.VictimResponse)
def create_victim(victim: schemas.VictimCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.create_victim(db=db, victim=victim)

@router.get("/victim/{victim_id}", response_model=schemas.VictimResponse)
def read_victim(victim_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    db_victim = crud.get_victim(db, victim_id=victim_id)
    if db_victim is None:
        raise HTTPException(status_code=404, detail="Victim not found")
    return db_victim

@router.get("/victims", response_model=list[schemas.VictimResponse])
def read_victims(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_victims(db, skip=skip, limit=limit)

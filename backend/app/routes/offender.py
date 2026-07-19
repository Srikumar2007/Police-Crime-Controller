from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from .. import crud, schemas
from ..auth import get_current_user

router = APIRouter()

@router.post("/offender", response_model=schemas.OffenderResponse)
def create_offender(offender: schemas.OffenderCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.create_offender(db=db, offender=offender)

@router.get("/offender/{offender_id}", response_model=schemas.OffenderResponse)
def read_offender(offender_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    db_offender = crud.get_offender(db, offender_id=offender_id)
    if db_offender is None:
        raise HTTPException(status_code=404, detail="Offender not found")
    return db_offender

@router.get("/offenders", response_model=list[schemas.OffenderResponse])
def read_offenders(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_offenders(db, skip=skip, limit=limit)

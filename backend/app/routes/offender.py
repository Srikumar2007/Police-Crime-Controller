from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload
from ..database import get_db
from .. import crud, schemas, models
from ..auth import get_current_user

router = APIRouter()

@router.post("/offender", response_model=schemas.OffenderResponse)
def create_offender(offender: schemas.OffenderCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.create_offender(db=db, offender=offender)

@router.get("/offender/{offender_id}")
def read_offender(offender_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    db_offender = db.query(models.Offender).filter(models.Offender.offender_id == offender_id).first()
    if db_offender is None:
        raise HTTPException(status_code=404, detail="Offender not found")
    crimes = db.query(models.Crime).options(
        joinedload(models.Crime.location),
        joinedload(models.Crime.victim),
    ).filter(models.Crime.offender_id == offender_id).all()
    return {
        "offender_id": db_offender.offender_id,
        "name": db_offender.name,
        "age": db_offender.age,
        "gender": db_offender.gender,
        "criminal_status": db_offender.criminal_status,
        "crimes": [
            {
                "crime_id": c.crime_id,
                "crime_type": c.crime_type,
                "crime_date": str(c.crime_date),
                "status": c.status,
                "location": {
                    "city": c.location.city if c.location else None,
                    "district": c.location.district if c.location else None,
                } if c.location else None,
                "victim": {
                    "name": c.victim.name if c.victim else None,
                } if c.victim else None,
            }
            for c in crimes
        ],
    }

@router.get("/offenders", response_model=list[schemas.OffenderResponse])
def read_offenders(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_offenders(db, skip=skip, limit=limit)

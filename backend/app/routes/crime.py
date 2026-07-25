from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from ..database import get_db
from .. import crud, schemas, models
from ..auth import get_current_user

router = APIRouter()

@router.post("/crime", response_model=schemas.CrimeResponse)
def create_crime(crime: schemas.CrimeCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.create_crime(db=db, crime=crime)

@router.get("/crime/{crime_id}", response_model=schemas.CrimeResponse)
def read_crime(crime_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    db_crime = crud.get_crime(db, crime_id=crime_id)
    if db_crime is None:
        raise HTTPException(status_code=404, detail="Crime not found")
    return db_crime

@router.get("/crime/{crime_id}/evidence")
def read_crime_evidence(crime_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    items = db.query(models.Evidence).filter(models.Evidence.crime_id == crime_id).all()
    return [
        {
            "evidence_id": e.evidence_id,
            "crime_id": e.crime_id,
            "evidence_type": e.evidence_type,
            "description": e.description,
            "collected_date": str(e.collected_date) if e.collected_date else None,
        }
        for e in items
    ]

@router.get("/crimes", response_model=list[schemas.CrimeResponse])
def read_crimes(skip: int = 0, limit: int = 100, crime_type: str = None, district: str = None, status: str = None, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_crimes(db, skip=skip, limit=limit, crime_type=crime_type, district=district, status=status)

@router.put("/crime/{crime_id}", response_model=schemas.CrimeResponse)
def update_crime(crime_id: int, crime: schemas.CrimeCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    db_crime = crud.update_crime(db, crime_id=crime_id, crime=crime)
    if db_crime is None:
        raise HTTPException(status_code=404, detail="Crime not found")
    return db_crime

@router.delete("/crime/{crime_id}")
def delete_crime(crime_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    success = crud.delete_crime(db, crime_id=crime_id)
    if not success:
        raise HTTPException(status_code=404, detail="Crime not found")
    return {"message": "Crime deleted successfully"}

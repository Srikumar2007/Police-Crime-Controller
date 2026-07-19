from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from .. import crud
from ..auth import get_current_user

router = APIRouter()

@router.get("/dashboard/summary")
def get_summary(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_dashboard_summary(db)

@router.get("/dashboard/hotspots")
def get_hotspots(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_crime_by_district(db)

@router.get("/dashboard/monthly-trends")
def get_monthly_trends(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    from sqlalchemy import func, extract
    from ..models import Crime
    return db.query(
        extract('month', Crime.crime_date).label('month'),
        func.count(Crime.crime_id).label('count')
    ).group_by('month').all()

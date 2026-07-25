from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from .. import crud
from ..auth import get_current_user

router = APIRouter()

@router.get("/police-stations")
def read_police_stations(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    stations = crud.get_police_stations(db)
    return [
        {
            "id": s.station_id,
            "name": s.station_name,
            "district": s.district,
            "phone": s.phone,
        }
        for s in stations
    ]

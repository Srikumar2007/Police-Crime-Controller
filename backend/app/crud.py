from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func, extract
from . import models, schemas
from .auth import get_password_hash
from fastapi import HTTPException

# Victim
def get_victim(db: Session, victim_id: int):
    return db.query(models.Victim).filter(models.Victim.victim_id == victim_id).first()

def get_victims(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Victim).offset(skip).limit(limit).all()

def create_victim(db: Session, victim: schemas.VictimCreate):
    db_victim = models.Victim(**victim.dict())
    db.add(db_victim)
    db.commit()
    db.refresh(db_victim)
    return db_victim

# Offender
def get_offender(db: Session, offender_id: int):
    return db.query(models.Offender).filter(models.Offender.offender_id == offender_id).first()

def get_offenders(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Offender).offset(skip).limit(limit).all()

def create_offender(db: Session, offender: schemas.OffenderCreate):
    db_offender = models.Offender(**offender.dict())
    db.add(db_offender)
    db.commit()
    db.refresh(db_offender)
    return db_offender

# Crime
def _validate_crime_ids(db, crime):
    if not db.query(models.Victim).filter(models.Victim.victim_id == crime.victim_id).first():
        raise HTTPException(status_code=400, detail=f"Victim ID {crime.victim_id} not found")
    if not db.query(models.Offender).filter(models.Offender.offender_id == crime.offender_id).first():
        raise HTTPException(status_code=400, detail=f"Offender ID {crime.offender_id} not found")
    if not db.query(models.PoliceStation).filter(models.PoliceStation.station_id == crime.police_station_id).first():
        raise HTTPException(status_code=400, detail=f"Police Station ID {crime.police_station_id} not found")
    if not db.query(models.Location).filter(models.Location.location_id == crime.location_id).first():
        raise HTTPException(status_code=400, detail=f"Location ID {crime.location_id} not found")

def get_crime(db: Session, crime_id: int):
    return db.query(models.Crime).options(
        joinedload(models.Crime.location),
        joinedload(models.Crime.victim),
        joinedload(models.Crime.offender),
        joinedload(models.Crime.police_station),
    ).filter(models.Crime.crime_id == crime_id).first()

def _base_crime_query(db):
    return db.query(models.Crime).options(
        joinedload(models.Crime.location),
        joinedload(models.Crime.victim),
        joinedload(models.Crime.offender),
        joinedload(models.Crime.police_station),
    )

def get_crimes(db: Session, skip: int = 0, limit: int = 100, crime_type: str = None, district: str = None, status: str = None):
    query = _base_crime_query(db)
    if crime_type:
        query = query.filter(models.Crime.crime_type == crime_type)
    if district:
        query = query.join(models.Location, models.Crime.location_id == models.Location.location_id).filter(models.Location.district == district)
    if status:
        query = query.filter(models.Crime.status == status)
    return query.offset(skip).limit(limit).all()

def create_crime(db: Session, crime: schemas.CrimeCreate):
    _validate_crime_ids(db, crime)
    db_crime = models.Crime(**crime.dict())
    db.add(db_crime)
    db.commit()
    db.refresh(db_crime)
    return get_crime(db, db_crime.crime_id)

def update_crime(db: Session, crime_id: int, crime: schemas.CrimeCreate):
    db_crime = db.query(models.Crime).filter(models.Crime.crime_id == crime_id).first()
    if db_crime:
        _validate_crime_ids(db, crime)
        for key, value in crime.dict().items():
            setattr(db_crime, key, value)
        db.commit()
        db.refresh(db_crime)
    return db_crime

def delete_crime(db: Session, crime_id: int):
    db_crime = db.query(models.Crime).filter(models.Crime.crime_id == crime_id).first()
    if db_crime:
        db.delete(db_crime)
        db.commit()
        return True
    return False

# Evidence
def get_evidence(db: Session, evidence_id: int):
    return db.query(models.Evidence).filter(models.Evidence.evidence_id == evidence_id).first()

def get_evidence_by_crime(db: Session, crime_id: int):
    return db.query(models.Evidence).filter(models.Evidence.crime_id == crime_id).all()

def create_evidence(db: Session, evidence: schemas.EvidenceCreate):
    db_evidence = models.Evidence(**evidence.dict())
    db.add(db_evidence)
    db.commit()
    db.refresh(db_evidence)
    return db_evidence

# User
def get_user(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()

def create_user(db: Session, user: schemas.UserCreate):
    db_user = models.User(
        username=user.username,
        password_hash=get_password_hash(user.password),
        role=user.role
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_user_by_id(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.user_id == user_id).first()

def update_user_password(db: Session, user_id: int, new_password: str):
    user = db.query(models.User).filter(models.User.user_id == user_id).first()
    if user:
        user.password_hash = get_password_hash(new_password)
        db.commit()
        return True
    return False

# Dashboard
def get_dashboard_summary(db: Session):
    total_crimes = db.query(models.Crime).count()
    open_cases = db.query(models.Crime).filter(models.Crime.status == "Open").count()
    solved_cases = db.query(models.Crime).filter(models.Crime.status == "Solved").count()
    total_victims = db.query(models.Victim).count()
    total_offenders = db.query(models.Offender).count()
    return {
        "total_crimes": total_crimes,
        "open_cases": open_cases,
        "solved_cases": solved_cases,
        "total_victims": total_victims,
        "total_offenders": total_offenders
    }

def get_crime_by_district(db: Session):
    rows = db.query(
        models.Location.district, func.count(models.Crime.crime_id)
    ).join(models.Location, models.Crime.location_id == models.Location.location_id).group_by(models.Location.district).all()
    return [{"area": r[0], "count": r[1]} for r in rows]

# ── Frontend Analytics Endpoints ──

def get_statistics(db: Session):
    total = db.query(models.Crime).count()
    solved = db.query(models.Crime).filter(models.Crime.status == "Solved").count()
    pending = db.query(models.Crime).filter(models.Crime.status == "Open").count()
    high_risk = db.query(models.Location.district).join(
        models.Crime, models.Crime.location_id == models.Location.location_id
    ).group_by(
        models.Location.district
    ).having(func.count(models.Crime.crime_id) > 5).count()
    return {
        "totalCrimes": total,
        "solvedCases": solved,
        "pendingCases": pending,
        "highRiskAreas": high_risk,
    }

def get_trends(db: Session):
    rows = db.query(
        extract('year', models.Crime.crime_date).label('year'),
        extract('month', models.Crime.crime_date).label('month'),
        func.count(models.Crime.crime_id).label('count')
    ).group_by('year', 'month').order_by('year', 'month').all()
    return [{"year": int(r.year), "month": int(r.month), "count": r.count} for r in rows]

def get_categories(db: Session):
    rows = db.query(
        models.Crime.crime_type, func.count(models.Crime.crime_id)
    ).group_by(models.Crime.crime_type).all()
    return [{"name": r[0], "value": r[1]} for r in rows]

def get_areas(db: Session):
    rows = db.query(
        models.Location.district, func.count(models.Crime.crime_id)
    ).join(models.Crime, models.Crime.location_id == models.Location.location_id).group_by(models.Location.district).all()
    return [{"area": r[0], "count": r[1]} for r in rows]

def get_timeline(db: Session):
    rows = db.query(
        extract('hour', models.Crime.crime_time).label('hour'),
        func.count(models.Crime.crime_id).label('count')
    ).group_by('hour').all()
    buckets = {"Morning": 0, "Afternoon": 0, "Evening": 0, "Night": 0}
    for r in rows:
        h = int(r.hour)
        if 5 <= h < 12:
            buckets["Morning"] += r.count
        elif 12 <= h < 17:
            buckets["Afternoon"] += r.count
        elif 17 < h < 21:
            buckets["Evening"] += r.count
        else:
            buckets["Night"] += r.count
    return [{"period": k, "count": v} for k, v in buckets.items() if v > 0]

def get_hotspots(db: Session):
    rows = db.query(
        models.Location.latitude, models.Location.longitude,
        func.count(models.Crime.crime_id).label('intensity')
    ).join(models.Crime, models.Crime.location_id == models.Location.location_id).group_by(
        models.Location.latitude, models.Location.longitude
    ).all()
    return [
        {
            "latitude": float(r.latitude) if r.latitude else 0,
            "longitude": float(r.longitude) if r.longitude else 0,
            "intensity": min(r.intensity * 10, 100),
        }
        for r in rows
    ]

def get_filtered_crimes(db: Session, crime_type=None, area=None, police_station=None,
                         date_from=None, date_to=None, skip=0, limit=100):
    query = _base_crime_query(db)
    if crime_type:
        query = query.filter(models.Crime.crime_type == crime_type)
    if area:
        query = query.join(models.Location, models.Crime.location_id == models.Location.location_id).filter(models.Location.district == area)
    if police_station:
        query = query.join(models.PoliceStation, models.Crime.police_station_id == models.PoliceStation.station_id).filter(
            models.PoliceStation.station_name == police_station
        )
    if date_from:
        query = query.filter(models.Crime.crime_date >= date_from)
    if date_to:
        query = query.filter(models.Crime.crime_date <= date_to)
    return query.offset(skip).limit(limit).all()

def get_police_stations(db: Session):
    return db.query(models.PoliceStation).all()

def get_recent_crimes(db: Session, limit: int = 6):
    return _base_crime_query(db).order_by(models.Crime.crime_date.desc()).limit(limit).all()

def get_recent_activity(db: Session, limit: int = 10):
    crimes = _base_crime_query(db).order_by(models.Crime.crime_date.desc()).limit(limit).all()
    activity = []
    for c in crimes:
        loc = c.location
        city = loc.city if loc else "Unknown"
        if c.status == "Open":
            activity.append(f"{c.crime_type} reported - {city}")
        elif c.status == "Solved":
            activity.append(f"{c.crime_type} case solved - {city}")
        elif c.status == "Investigating":
            activity.append(f"{c.crime_type} under investigation - {city}")
        else:
            activity.append(f"{c.crime_type} - {city}")
    return activity

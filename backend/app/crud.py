from sqlalchemy.orm import Session
from . import models, schemas
from .auth import get_password_hash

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
def get_crime(db: Session, crime_id: int):
    return db.query(models.Crime).filter(models.Crime.crime_id == crime_id).first()

def get_crimes(db: Session, skip: int = 0, limit: int = 100, crime_type: str = None, district: str = None, status: str = None):
    query = db.query(models.Crime)
    if crime_type:
        query = query.filter(models.Crime.crime_type == crime_type)
    if district:
        query = query.join(models.Location).filter(models.Location.district == district)
    if status:
        query = query.filter(models.Crime.status == status)
    return query.offset(skip).limit(limit).all()

def create_crime(db: Session, crime: schemas.CrimeCreate):
    db_crime = models.Crime(**crime.dict())
    db.add(db_crime)
    db.commit()
    db.refresh(db_crime)
    return db_crime

def update_crime(db: Session, crime_id: int, crime: schemas.CrimeCreate):
    db_crime = db.query(models.Crime).filter(models.Crime.crime_id == crime_id).first()
    if db_crime:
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

def get_crime_by_type(db: Session):
    from sqlalchemy import func
    return db.query(models.Crime.crime_type, func.count(models.Crime.crime_id)).group_by(models.Crime.crime_type).all()

def get_crime_by_district(db: Session):
    from sqlalchemy import func
    return db.query(models.Location.district, func.count(models.Crime.crime_id)).join(models.Location).group_by(models.Location.district).all()

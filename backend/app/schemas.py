from pydantic import BaseModel
from datetime import date, time
from typing import Optional

# Victim
class VictimBase(BaseModel):
    name: str
    age: int
    gender: str
    phone: str

class VictimCreate(VictimBase):
    pass

class VictimResponse(VictimBase):
    victim_id: int
    class Config:
        from_attributes = True

# Offender
class OffenderBase(BaseModel):
    name: str
    age: int
    gender: str
    criminal_status: str

class OffenderCreate(OffenderBase):
    pass

class OffenderResponse(OffenderBase):
    offender_id: int
    class Config:
        from_attributes = True

# PoliceStation
class PoliceStationBase(BaseModel):
    station_name: str
    district: str
    phone: str

class PoliceStationCreate(PoliceStationBase):
    pass

class PoliceStationResponse(PoliceStationBase):
    station_id: int
    class Config:
        from_attributes = True

# Location
class LocationBase(BaseModel):
    address: str
    city: str
    district: str
    latitude: str
    longitude: str

class LocationCreate(LocationBase):
    pass

class LocationResponse(LocationBase):
    location_id: int
    class Config:
        from_attributes = True

# Evidence
class EvidenceBase(BaseModel):
    crime_id: int
    evidence_type: str
    description: str
    collected_date: date

class EvidenceCreate(EvidenceBase):
    pass

class EvidenceResponse(EvidenceBase):
    evidence_id: int
    class Config:
        from_attributes = True

# Crime
class CrimeBase(BaseModel):
    crime_type: str
    crime_date: date
    crime_time: time
    status: str
    victim_id: int
    offender_id: int
    police_station_id: int
    location_id: int

class CrimeCreate(CrimeBase):
    pass

class CrimeResponse(CrimeBase):
    crime_id: int
    class Config:
        from_attributes = True

# User
class UserCreate(BaseModel):
    username: str
    password: str
    role: str = "viewer"

class Token(BaseModel):
    access_token: str
    token_type: str

class LoginRequest(BaseModel):
    username: str
    password: str

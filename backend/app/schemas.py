from pydantic import BaseModel
from datetime import date, time, datetime
from typing import Optional, List

# ── Victim ──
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

# ── Offender ──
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

# ── PoliceStation ──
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

# ── Location ──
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

# ── Evidence ──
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

# ── Crime (flat for creation) ──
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

# ── Crime with nested relationships (for responses) ──
class CrimeResponse(BaseModel):
    crime_id: int
    crime_type: str
    crime_date: date
    crime_time: time
    status: str
    victim_id: int
    offender_id: int
    police_station_id: int
    location_id: int
    location: Optional[LocationResponse] = None
    victim: Optional[VictimResponse] = None
    offender: Optional[OffenderResponse] = None
    police_station: Optional[PoliceStationResponse] = None

    class Config:
        from_attributes = True

# ── User ──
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

class ChangePasswordRequest(BaseModel):
    old_password: str
    new_password: str

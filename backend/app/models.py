from sqlalchemy import Column, Integer, String, Date, Time, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class Victim(Base):
    __tablename__ = "victim"
    victim_id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(100))
    age = Column(Integer)
    gender = Column(String(20))
    phone = Column(String(15))
    crimes = relationship("Crime", back_populates="victim")

class Offender(Base):
    __tablename__ = "offender"
    offender_id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(100))
    age = Column(Integer)
    gender = Column(String(20))
    criminal_status = Column(String(50))
    crimes = relationship("Crime", back_populates="offender")

class PoliceStation(Base):
    __tablename__ = "police_station"
    station_id = Column(Integer, primary_key=True, autoincrement=True)
    station_name = Column(String(100))
    district = Column(String(100))
    phone = Column(String(15))
    crimes = relationship("Crime", back_populates="police_station")

class Location(Base):
    __tablename__ = "location"
    location_id = Column(Integer, primary_key=True, autoincrement=True)
    address = Column(String(200))
    city = Column(String(100))
    district = Column(String(100))
    latitude = Column(String(20))
    longitude = Column(String(20))
    crimes = relationship("Crime", back_populates="location")

class Crime(Base):
    __tablename__ = "crime"
    crime_id = Column(Integer, primary_key=True, autoincrement=True)
    crime_type = Column(String(100))
    crime_date = Column(Date)
    crime_time = Column(Time)
    status = Column(String(50))
    victim_id = Column(Integer, ForeignKey("victim.victim_id"))
    offender_id = Column(Integer, ForeignKey("offender.offender_id"))
    police_station_id = Column(Integer, ForeignKey("police_station.station_id"))
    location_id = Column(Integer, ForeignKey("location.location_id"))
    
    victim = relationship("Victim", back_populates="crimes")
    offender = relationship("Offender", back_populates="crimes")
    police_station = relationship("PoliceStation", back_populates="crimes")
    location = relationship("Location", back_populates="crimes")
    evidence = relationship("Evidence", back_populates="crime")

class Evidence(Base):
    __tablename__ = "evidence"
    evidence_id = Column(Integer, primary_key=True, autoincrement=True)
    crime_id = Column(Integer, ForeignKey("crime.crime_id"))
    evidence_type = Column(String(100))
    description = Column(String(200))
    collected_date = Column(Date)
    crime = relationship("Crime", back_populates="evidence")

class Vehicle(Base):
    __tablename__ = "vehicle"
    vehicle_id = Column(Integer, primary_key=True, autoincrement=True)
    plate_number = Column(String(20))
    model = Column(String(100))
    color = Column(String(50))
    owner_name = Column(String(100))

class Phone(Base):
    __tablename__ = "phone"
    phone_id = Column(Integer, primary_key=True, autoincrement=True)
    phone_number = Column(String(15))
    owner_name = Column(String(100))
    imei = Column(String(20))

class User(Base):
    __tablename__ = "users"
    user_id = Column(Integer, primary_key=True, autoincrement=True)
    username = Column(String(100), unique=True)
    password_hash = Column(String(200))
    role = Column(String(50))

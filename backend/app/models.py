from sqlalchemy import Column, Integer, String, Date, Time, DateTime, ForeignKey, Text, Float, Boolean, Numeric
from sqlalchemy.orm import relationship
from .database import Base

# ==========================================
# MASTER / LOOKUP TABLES (Police FIR Schema)
# ==========================================

class State(Base):
    __tablename__ = "state"
    StateID = Column(Integer, primary_key=True, autoincrement=True)
    StateName = Column(String(100))
    NationalityID = Column(Integer, nullable=True)
    Active = Column(Boolean, default=True)

    districts = relationship("District", back_populates="state")
    courts = relationship("Court", back_populates="state")
    units = relationship("Unit", back_populates="state")

class District(Base):
    __tablename__ = "district"
    DistrictID = Column(Integer, primary_key=True, autoincrement=True)
    DistrictName = Column(String(100))
    StateID = Column(Integer, ForeignKey("state.StateID"), nullable=True)
    Active = Column(Boolean, default=True)

    state = relationship("State", back_populates="districts")
    courts = relationship("Court", back_populates="district")
    units = relationship("Unit", back_populates="district")
    employees = relationship("Employee", back_populates="district")

class UnitType(Base):
    __tablename__ = "unittype"
    UnitTypeID = Column(Integer, primary_key=True, autoincrement=True)
    UnitTypeName = Column(String(100))
    CityDistState = Column(String(50), nullable=True)
    Hierarchy = Column(Integer, nullable=True)
    Active = Column(Boolean, default=True)

    units = relationship("Unit", back_populates="unit_type")

class Unit(Base):
    __tablename__ = "unit"
    UnitID = Column(Integer, primary_key=True, autoincrement=True)
    UnitName = Column(String(150))
    TypeID = Column(Integer, ForeignKey("unittype.UnitTypeID"), nullable=True)
    ParentUnit = Column(Integer, nullable=True)
    NationalityID = Column(Integer, nullable=True)
    StateID = Column(Integer, ForeignKey("state.StateID"), nullable=True)
    DistrictID = Column(Integer, ForeignKey("district.DistrictID"), nullable=True)
    Active = Column(Boolean, default=True)

    unit_type = relationship("UnitType", back_populates="units")
    state = relationship("State", back_populates="units")
    district = relationship("District", back_populates="units")
    employees = relationship("Employee", back_populates="unit")
    cases = relationship("CaseMaster", back_populates="police_unit")

class Rank(Base):
    __tablename__ = "rank_master"
    RankID = Column(Integer, primary_key=True, autoincrement=True)
    RankName = Column(String(100))
    Hierarchy = Column(Integer, nullable=True)
    Active = Column(Boolean, default=True)

    employees = relationship("Employee", back_populates="rank")

class Designation(Base):
    __tablename__ = "designation"
    DesignationID = Column(Integer, primary_key=True, autoincrement=True)
    DesignationName = Column(String(100))
    Active = Column(Boolean, default=True)
    SortOrder = Column(Integer, nullable=True)

    employees = relationship("Employee", back_populates="designation")

class Employee(Base):
    __tablename__ = "employee"
    EmployeeID = Column(Integer, primary_key=True, autoincrement=True)
    DistrictID = Column(Integer, ForeignKey("district.DistrictID"), nullable=True)
    UnitID = Column(Integer, ForeignKey("unit.UnitID"), nullable=True)
    RankID = Column(Integer, ForeignKey("rank_master.RankID"), nullable=True)
    DesignationID = Column(Integer, ForeignKey("designation.DesignationID"), nullable=True)
    KGID = Column(String(50), nullable=True)
    FirstName = Column(String(100))
    EmployeeDOB = Column(Date, nullable=True)
    GenderID = Column(Integer, nullable=True)
    BloodGroupID = Column(Integer, nullable=True)
    PhysicallyChallenged = Column(Boolean, default=False)
    AppointmentDate = Column(Date, nullable=True)

    district = relationship("District", back_populates="employees")
    unit = relationship("Unit", back_populates="employees")
    rank = relationship("Rank", back_populates="employees")
    designation = relationship("Designation", back_populates="employees")
    cases_registered = relationship("CaseMaster", back_populates="registering_officer")

class Court(Base):
    __tablename__ = "court"
    CourtID = Column(Integer, primary_key=True, autoincrement=True)
    CourtName = Column(String(150))
    DistrictID = Column(Integer, ForeignKey("district.DistrictID"), nullable=True)
    StateID = Column(Integer, ForeignKey("state.StateID"), nullable=True)
    Active = Column(Boolean, default=True)

    district = relationship("District", back_populates="courts")
    state = relationship("State", back_populates="courts")
    cases = relationship("CaseMaster", back_populates="court")

class CaseCategory(Base):
    __tablename__ = "casecategory"
    CaseCategoryID = Column(Integer, primary_key=True, autoincrement=True)
    LookupValue = Column(String(100))

    cases = relationship("CaseMaster", back_populates="case_category")

class GravityOffence(Base):
    __tablename__ = "gravityoffence"
    GravityOffenceID = Column(Integer, primary_key=True, autoincrement=True)
    LookupValue = Column(String(100))

    cases = relationship("CaseMaster", back_populates="gravity_offence")

class CaseStatusMaster(Base):
    __tablename__ = "casestatusmaster"
    CaseStatusID = Column(Integer, primary_key=True, autoincrement=True)
    CaseStatusName = Column(String(100))

    cases = relationship("CaseMaster", back_populates="case_status")

class CrimeHead(Base):
    __tablename__ = "crimehead"
    CrimeHeadID = Column(Integer, primary_key=True, autoincrement=True)
    CrimeGroupName = Column(String(150))
    Active = Column(Boolean, default=True)

    subheads = relationship("CrimeSubHead", back_populates="crime_head")
    cases = relationship("CaseMaster", back_populates="crime_major_head")

class CrimeSubHead(Base):
    __tablename__ = "crimesubhead"
    CrimeSubHeadID = Column(Integer, primary_key=True, autoincrement=True)
    CrimeHeadID = Column(Integer, ForeignKey("crimehead.CrimeHeadID"))
    CrimeHeadName = Column(String(150))
    SeqID = Column(Integer, nullable=True)

    crime_head = relationship("CrimeHead", back_populates="subheads")
    cases = relationship("CaseMaster", back_populates="crime_minor_head")

class CasteMaster(Base):
    __tablename__ = "castemaster"
    caste_master_id = Column(Integer, primary_key=True, autoincrement=True)
    caste_master_name = Column(String(100))

class ReligionMaster(Base):
    __tablename__ = "religionmaster"
    ReligionID = Column(Integer, primary_key=True, autoincrement=True)
    ReligionName = Column(String(100))

class OccupationMaster(Base):
    __tablename__ = "occupationmaster"
    OccupationID = Column(Integer, primary_key=True, autoincrement=True)
    OccupationName = Column(String(100))

class Act(Base):
    __tablename__ = "act"
    ActCode = Column(String(50), primary_key=True)
    ActDescription = Column(String(200))
    ShortName = Column(String(100), nullable=True)
    Active = Column(Boolean, default=True)

    sections = relationship("Section", back_populates="act")

class Section(Base):
    __tablename__ = "section"
    SectionID = Column(Integer, primary_key=True, autoincrement=True)
    ActCode = Column(String(50), ForeignKey("act.ActCode"))
    SectionCode = Column(String(50))
    SectionDescription = Column(String(200), nullable=True)
    Active = Column(Boolean, default=True)

    act = relationship("Act", back_populates="sections")

# ==========================================
# MAIN FIR / CASE MASTER TABLE
# ==========================================

class CaseMaster(Base):
    __tablename__ = "casemaster"
    CaseMasterID = Column(Integer, primary_key=True, autoincrement=True)
    CrimeNo = Column(String(50), unique=True, index=True)
    CaseNo = Column(String(50), index=True)
    CrimeRegisteredDate = Column(Date)
    PolicePersonID = Column(Integer, ForeignKey("employee.EmployeeID"), nullable=True)
    PoliceStationID = Column(Integer, ForeignKey("unit.UnitID"), nullable=True)
    CaseCategoryID = Column(Integer, ForeignKey("casecategory.CaseCategoryID"), nullable=True)
    GravityOffenceID = Column(Integer, ForeignKey("gravityoffence.GravityOffenceID"), nullable=True)
    CrimeMajorHeadID = Column(Integer, ForeignKey("crimehead.CrimeHeadID"), nullable=True)
    CrimeMinorHeadID = Column(Integer, ForeignKey("crimesubhead.CrimeSubHeadID"), nullable=True)
    CaseStatusID = Column(Integer, ForeignKey("casestatusmaster.CaseStatusID"), nullable=True)
    CourtID = Column(Integer, ForeignKey("court.CourtID"), nullable=True)
    
    IncidentFromDate = Column(DateTime, nullable=True)
    IncidentToDate = Column(DateTime, nullable=True)
    InfoReceivedPSDate = Column(DateTime, nullable=True)
    latitude = Column(Numeric(10, 8), nullable=True)
    longitude = Column(Numeric(11, 8), nullable=True)
    BriefFacts = Column(Text, nullable=True)

    registering_officer = relationship("Employee", back_populates="cases_registered")
    police_unit = relationship("Unit", back_populates="cases")
    case_category = relationship("CaseCategory", back_populates="cases")
    gravity_offence = relationship("GravityOffence", back_populates="cases")
    crime_major_head = relationship("CrimeHead", back_populates="cases")
    crime_minor_head = relationship("CrimeSubHead", back_populates="cases")
    case_status = relationship("CaseStatusMaster", back_populates="cases")
    court = relationship("Court", back_populates="cases")

    complainants = relationship("ComplainantDetails", back_populates="case_master")
    victims = relationship("VictimFIR", back_populates="case_master")
    accused_list = relationship("Accused", back_populates="case_master")
    arrests = relationship("ArrestSurrender", back_populates="case_master")
    chargesheet = relationship("ChargesheetDetails", back_populates="case_master", uselist=False)

class ComplainantDetails(Base):
    __tablename__ = "complainantdetails"
    ComplainantID = Column(Integer, primary_key=True, autoincrement=True)
    CaseMasterID = Column(Integer, ForeignKey("casemaster.CaseMasterID"))
    ComplainantName = Column(String(150))
    AgeYear = Column(Integer, nullable=True)
    OccupationID = Column(Integer, ForeignKey("occupationmaster.OccupationID"), nullable=True)
    ReligionID = Column(Integer, ForeignKey("religionmaster.ReligionID"), nullable=True)
    CasteID = Column(Integer, ForeignKey("castemaster.caste_master_id"), nullable=True)
    GenderID = Column(Integer, nullable=True)

    case_master = relationship("CaseMaster", back_populates="complainants")

class VictimFIR(Base):
    __tablename__ = "victim_fir"
    VictimMasterID = Column(Integer, primary_key=True, autoincrement=True)
    CaseMasterID = Column(Integer, ForeignKey("casemaster.CaseMasterID"))
    VictimName = Column(String(150))
    AgeYear = Column(Integer, nullable=True)
    GenderID = Column(Integer, nullable=True)
    VictimPolice = Column(String(10), default="0")

    case_master = relationship("CaseMaster", back_populates="victims")

class Accused(Base):
    __tablename__ = "accused"
    AccusedMasterID = Column(Integer, primary_key=True, autoincrement=True)
    CaseMasterID = Column(Integer, ForeignKey("casemaster.CaseMasterID"))
    AccusedName = Column(String(150))
    AgeYear = Column(Integer, nullable=True)
    GenderID = Column(Integer, nullable=True)
    PersonID = Column(String(20), nullable=True)  # e.g., A1, A2, A3

    case_master = relationship("CaseMaster", back_populates="accused_list")
    arrests = relationship("ArrestSurrender", back_populates="accused")

class ArrestSurrender(Base):
    __tablename__ = "arrestsurrender"
    ArrestSurrenderID = Column(Integer, primary_key=True, autoincrement=True)
    CaseMasterID = Column(Integer, ForeignKey("casemaster.CaseMasterID"))
    ArrestSurrenderTypeID = Column(Integer, nullable=True)
    ArrestSurrenderDate = Column(Date, nullable=True)
    ArrestSurrenderStateId = Column(Integer, ForeignKey("state.StateID"), nullable=True)
    ArrestSurrenderDistrictId = Column(Integer, ForeignKey("district.DistrictID"), nullable=True)
    PoliceStationID = Column(Integer, ForeignKey("unit.UnitID"), nullable=True)
    IOID = Column(Integer, ForeignKey("employee.EmployeeID"), nullable=True)
    CourtID = Column(Integer, ForeignKey("court.CourtID"), nullable=True)
    AccusedMasterID = Column(Integer, ForeignKey("accused.AccusedMasterID"), nullable=True)
    IsAccused = Column(Boolean, default=True)
    IsComplainantAccused = Column(Boolean, default=False)

    case_master = relationship("CaseMaster", back_populates="arrests")
    accused = relationship("Accused", back_populates="arrests")

class ChargesheetDetails(Base):
    __tablename__ = "chargesheetdetails"
    CSID = Column(Integer, primary_key=True, autoincrement=True)
    CaseMasterID = Column(Integer, ForeignKey("casemaster.CaseMasterID"))
    csdate = Column(DateTime, nullable=True)
    cstype = Column(String(10), nullable=True)  # A->Chargesheet, B->False Case, C->Undetected
    PolicePersonID = Column(Integer, ForeignKey("employee.EmployeeID"), nullable=True)

    case_master = relationship("CaseMaster", back_populates="chargesheet")

class ActSectionAssociation(Base):
    __tablename__ = "actsectionassociation"
    AssociationID = Column(Integer, primary_key=True, autoincrement=True)
    CaseMasterID = Column(Integer, ForeignKey("casemaster.CaseMasterID"))
    ActID = Column(String(50), ForeignKey("act.ActCode"), nullable=True)
    SectionID = Column(Integer, ForeignKey("section.SectionID"), nullable=True)
    ActOrderID = Column(Integer, nullable=True)
    SectionOrderID = Column(Integer, nullable=True)

# ==========================================
# LEGACY / SIMPLIFIED MODELS (FOR COMPATIBILITY)
# ==========================================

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

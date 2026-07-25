CREATE DATABASE IF NOT EXISTS crime_investigation_db;
USE crime_investigation_db;

-- ==========================================
-- POLICE FIR SYSTEM (KARNATAKA POLICE DB SCHEMA)
-- ==========================================

CREATE TABLE IF NOT EXISTS state (
    StateID INT PRIMARY KEY AUTO_INCREMENT,
    StateName VARCHAR(100),
    NationalityID INT,
    Active TINYINT(1) DEFAULT 1
);

CREATE TABLE IF NOT EXISTS district (
    DistrictID INT PRIMARY KEY AUTO_INCREMENT,
    DistrictName VARCHAR(100),
    StateID INT,
    Active TINYINT(1) DEFAULT 1,
    FOREIGN KEY (StateID) REFERENCES state(StateID)
);

CREATE TABLE IF NOT EXISTS unittype (
    UnitTypeID INT PRIMARY KEY AUTO_INCREMENT,
    UnitTypeName VARCHAR(100),
    CityDistState VARCHAR(50),
    Hierarchy INT,
    Active TINYINT(1) DEFAULT 1
);

CREATE TABLE IF NOT EXISTS unit (
    UnitID INT PRIMARY KEY AUTO_INCREMENT,
    UnitName VARCHAR(150),
    TypeID INT,
    ParentUnit INT,
    NationalityID INT,
    StateID INT,
    DistrictID INT,
    Active TINYINT(1) DEFAULT 1,
    FOREIGN KEY (TypeID) REFERENCES unittype(UnitTypeID),
    FOREIGN KEY (StateID) REFERENCES state(StateID),
    FOREIGN KEY (DistrictID) REFERENCES district(DistrictID)
);

CREATE TABLE IF NOT EXISTS rank_master (
    RankID INT PRIMARY KEY AUTO_INCREMENT,
    RankName VARCHAR(100),
    Hierarchy INT,
    Active TINYINT(1) DEFAULT 1
);

CREATE TABLE IF NOT EXISTS designation (
    DesignationID INT PRIMARY KEY AUTO_INCREMENT,
    DesignationName VARCHAR(100),
    Active TINYINT(1) DEFAULT 1,
    SortOrder INT
);

CREATE TABLE IF NOT EXISTS employee (
    EmployeeID INT PRIMARY KEY AUTO_INCREMENT,
    DistrictID INT,
    UnitID INT,
    RankID INT,
    DesignationID INT,
    KGID VARCHAR(50),
    FirstName VARCHAR(100),
    EmployeeDOB DATE,
    GenderID INT,
    BloodGroupID INT,
    PhysicallyChallenged TINYINT(1) DEFAULT 0,
    AppointmentDate DATE,
    FOREIGN KEY (DistrictID) REFERENCES district(DistrictID),
    FOREIGN KEY (UnitID) REFERENCES unit(UnitID),
    FOREIGN KEY (RankID) REFERENCES rank_master(RankID),
    FOREIGN KEY (DesignationID) REFERENCES designation(DesignationID)
);

CREATE TABLE IF NOT EXISTS court (
    CourtID INT PRIMARY KEY AUTO_INCREMENT,
    CourtName VARCHAR(150),
    DistrictID INT,
    StateID INT,
    Active TINYINT(1) DEFAULT 1,
    FOREIGN KEY (DistrictID) REFERENCES district(DistrictID),
    FOREIGN KEY (StateID) REFERENCES state(StateID)
);

CREATE TABLE IF NOT EXISTS casecategory (
    CaseCategoryID INT PRIMARY KEY AUTO_INCREMENT,
    LookupValue VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS gravityoffence (
    GravityOffenceID INT PRIMARY KEY AUTO_INCREMENT,
    LookupValue VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS casestatusmaster (
    CaseStatusID INT PRIMARY KEY AUTO_INCREMENT,
    CaseStatusName VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS crimehead (
    CrimeHeadID INT PRIMARY KEY AUTO_INCREMENT,
    CrimeGroupName VARCHAR(150),
    Active TINYINT(1) DEFAULT 1
);

CREATE TABLE IF NOT EXISTS crimesubhead (
    CrimeSubHeadID INT PRIMARY KEY AUTO_INCREMENT,
    CrimeHeadID INT,
    CrimeHeadName VARCHAR(150),
    SeqID INT,
    FOREIGN KEY (CrimeHeadID) REFERENCES crimehead(CrimeHeadID)
);

CREATE TABLE IF NOT EXISTS castemaster (
    caste_master_id INT PRIMARY KEY AUTO_INCREMENT,
    caste_master_name VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS religionmaster (
    ReligionID INT PRIMARY KEY AUTO_INCREMENT,
    ReligionName VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS occupationmaster (
    OccupationID INT PRIMARY KEY AUTO_INCREMENT,
    OccupationName VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS act (
    ActCode VARCHAR(50) PRIMARY KEY,
    ActDescription VARCHAR(200),
    ShortName VARCHAR(100),
    Active TINYINT(1) DEFAULT 1
);

CREATE TABLE IF NOT EXISTS section (
    SectionID INT PRIMARY KEY AUTO_INCREMENT,
    ActCode VARCHAR(50),
    SectionCode VARCHAR(50),
    SectionDescription VARCHAR(200),
    Active TINYINT(1) DEFAULT 1,
    FOREIGN KEY (ActCode) REFERENCES act(ActCode)
);

CREATE TABLE IF NOT EXISTS casemaster (
    CaseMasterID INT PRIMARY KEY AUTO_INCREMENT,
    CrimeNo VARCHAR(50) UNIQUE,
    CaseNo VARCHAR(50),
    CrimeRegisteredDate DATE,
    PolicePersonID INT,
    PoliceStationID INT,
    CaseCategoryID INT,
    GravityOffenceID INT,
    CrimeMajorHeadID INT,
    CrimeMinorHeadID INT,
    CaseStatusID INT,
    CourtID INT,
    IncidentFromDate DATETIME,
    IncidentToDate DATETIME,
    InfoReceivedPSDate DATETIME,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    BriefFacts TEXT,
    FOREIGN KEY (PolicePersonID) REFERENCES employee(EmployeeID),
    FOREIGN KEY (PoliceStationID) REFERENCES unit(UnitID),
    FOREIGN KEY (CaseCategoryID) REFERENCES casecategory(CaseCategoryID),
    FOREIGN KEY (GravityOffenceID) REFERENCES gravityoffence(GravityOffenceID),
    FOREIGN KEY (CrimeMajorHeadID) REFERENCES crimehead(CrimeHeadID),
    FOREIGN KEY (CrimeMinorHeadID) REFERENCES crimesubhead(CrimeSubHeadID),
    FOREIGN KEY (CaseStatusID) REFERENCES casestatusmaster(CaseStatusID),
    FOREIGN KEY (CourtID) REFERENCES court(CourtID)
);

CREATE TABLE IF NOT EXISTS complainantdetails (
    ComplainantID INT PRIMARY KEY AUTO_INCREMENT,
    CaseMasterID INT,
    ComplainantName VARCHAR(150),
    AgeYear INT,
    OccupationID INT,
    ReligionID INT,
    CasteID INT,
    GenderID INT,
    FOREIGN KEY (CaseMasterID) REFERENCES casemaster(CaseMasterID),
    FOREIGN KEY (OccupationID) REFERENCES occupationmaster(OccupationID),
    FOREIGN KEY (ReligionID) REFERENCES religionmaster(ReligionID),
    FOREIGN KEY (CasteID) REFERENCES castemaster(caste_master_id)
);

CREATE TABLE IF NOT EXISTS victim_fir (
    VictimMasterID INT PRIMARY KEY AUTO_INCREMENT,
    CaseMasterID INT,
    VictimName VARCHAR(150),
    AgeYear INT,
    GenderID INT,
    VictimPolice VARCHAR(10) DEFAULT '0',
    FOREIGN KEY (CaseMasterID) REFERENCES casemaster(CaseMasterID)
);

CREATE TABLE IF NOT EXISTS accused (
    AccusedMasterID INT PRIMARY KEY AUTO_INCREMENT,
    CaseMasterID INT,
    AccusedName VARCHAR(150),
    AgeYear INT,
    GenderID INT,
    PersonID VARCHAR(20),
    FOREIGN KEY (CaseMasterID) REFERENCES casemaster(CaseMasterID)
);

CREATE TABLE IF NOT EXISTS arrestsurrender (
    ArrestSurrenderID INT PRIMARY KEY AUTO_INCREMENT,
    CaseMasterID INT,
    ArrestSurrenderTypeID INT,
    ArrestSurrenderDate DATE,
    ArrestSurrenderStateId INT,
    ArrestSurrenderDistrictId INT,
    PoliceStationID INT,
    IOID INT,
    CourtID INT,
    AccusedMasterID INT,
    IsAccused TINYINT(1) DEFAULT 1,
    IsComplainantAccused TINYINT(1) DEFAULT 0,
    FOREIGN KEY (CaseMasterID) REFERENCES casemaster(CaseMasterID),
    FOREIGN KEY (ArrestSurrenderStateId) REFERENCES state(StateID),
    FOREIGN KEY (ArrestSurrenderDistrictId) REFERENCES district(DistrictID),
    FOREIGN KEY (PoliceStationID) REFERENCES unit(UnitID),
    FOREIGN KEY (IOID) REFERENCES employee(EmployeeID),
    FOREIGN KEY (CourtID) REFERENCES court(CourtID),
    FOREIGN KEY (AccusedMasterID) REFERENCES accused(AccusedMasterID)
);

CREATE TABLE IF NOT EXISTS chargesheetdetails (
    CSID INT PRIMARY KEY AUTO_INCREMENT,
    CaseMasterID INT,
    csdate DATETIME,
    cstype VARCHAR(10),
    PolicePersonID INT,
    FOREIGN KEY (CaseMasterID) REFERENCES casemaster(CaseMasterID),
    FOREIGN KEY (PolicePersonID) REFERENCES employee(EmployeeID)
);

CREATE TABLE IF NOT EXISTS actsectionassociation (
    AssociationID INT PRIMARY KEY AUTO_INCREMENT,
    CaseMasterID INT,
    ActID VARCHAR(50),
    SectionID INT,
    ActOrderID INT,
    SectionOrderID INT,
    FOREIGN KEY (CaseMasterID) REFERENCES casemaster(CaseMasterID),
    FOREIGN KEY (ActID) REFERENCES act(ActCode),
    FOREIGN KEY (SectionID) REFERENCES section(SectionID)
);

-- ==========================================
-- LEGACY / COMPATIBILITY TABLES
-- ==========================================

CREATE TABLE IF NOT EXISTS victim (
    victim_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    age INT,
    gender VARCHAR(20),
    phone VARCHAR(15)
);

CREATE TABLE IF NOT EXISTS offender (
    offender_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    age INT,
    gender VARCHAR(20),
    criminal_status VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS police_station (
    station_id INT PRIMARY KEY AUTO_INCREMENT,
    station_name VARCHAR(100),
    district VARCHAR(100),
    phone VARCHAR(15)
);

CREATE TABLE IF NOT EXISTS location (
    location_id INT PRIMARY KEY AUTO_INCREMENT,
    address VARCHAR(200),
    city VARCHAR(100),
    district VARCHAR(100),
    latitude VARCHAR(20),
    longitude VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS crime (
    crime_id INT PRIMARY KEY AUTO_INCREMENT,
    crime_type VARCHAR(100),
    crime_date DATE,
    crime_time TIME,
    status VARCHAR(50),
    victim_id INT,
    offender_id INT,
    police_station_id INT,
    location_id INT,
    FOREIGN KEY (victim_id) REFERENCES victim(victim_id),
    FOREIGN KEY (offender_id) REFERENCES offender(offender_id),
    FOREIGN KEY (police_station_id) REFERENCES police_station(station_id),
    FOREIGN KEY (location_id) REFERENCES location(location_id)
);

CREATE TABLE IF NOT EXISTS evidence (
    evidence_id INT PRIMARY KEY AUTO_INCREMENT,
    crime_id INT,
    evidence_type VARCHAR(100),
    description VARCHAR(200),
    collected_date DATE,
    FOREIGN KEY (crime_id) REFERENCES crime(crime_id)
);

CREATE TABLE IF NOT EXISTS vehicle (
    vehicle_id INT PRIMARY KEY AUTO_INCREMENT,
    plate_number VARCHAR(20),
    model VARCHAR(100),
    color VARCHAR(50),
    owner_name VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS phone (
    phone_id INT PRIMARY KEY AUTO_INCREMENT,
    phone_number VARCHAR(15),
    owner_name VARCHAR(100),
    imei VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE,
    password_hash VARCHAR(200),
    role VARCHAR(50)
);

INSERT IGNORE INTO users (username, password_hash, role) VALUES 
('admin', '$2b$12$LJ3m4ys3Lz0Qf5J5Q5Q5QeQ5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q', 'admin');

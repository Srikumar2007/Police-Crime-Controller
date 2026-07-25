import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from datetime import date, time, datetime
from app.database import SessionLocal, engine, Base
from app.models import (
    Victim, Offender, PoliceStation, Location, Crime, Evidence, User
)
from app.auth import get_password_hash

Base.metadata.create_all(bind=engine)
db = SessionLocal()

def seed():
    print("Seeding database...")

    if db.query(User).count() > 0:
        print("Database already seeded. Skipping.")
        db.close()
        return

    # ── Users ──
    users = [
        User(username="admin2", password_hash=get_password_hash("admin123"), role="admin"),
        User(username="officer1", password_hash=get_password_hash("officer123"), role="officer"),
        User(username="viewer1", password_hash=get_password_hash("viewer123"), role="viewer"),
    ]
    db.add_all(users)
    db.commit()
    print("  Users seeded")

    # ── Police Stations ──
    stations_data = [
        ("Koramangala PS", "Bangalore Urban", "080-25501001"),
        ("HSR Layout PS", "Bangalore Urban", "080-25720012"),
        ("Whitefield PS", "Bangalore Urban", "080-28452301"),
        ("JP Nagar PS", "Bangalore Urban", "080-26580123"),
        ("Indiranagar PS", "Bangalore Urban", "080-25284567"),
        ("Electronic City PS", "Bangalore Urban", "080-28520098"),
        ("Mysore North PS", "Mysore", "0821-2412345"),
        ("Mysore South PS", "Mysore", "0821-2423456"),
        ("Hubli PS", "Dharwad", "0836-2345678"),
        ("Mangalore PS", "Dakshina Kannada", "0824-2456789"),
        ("Belgaum PS", "Belgaum", "0831-2467890"),
        ("Gulbarga PS", "Gulbarga", "08472-245678"),
        ("Davangere PS", "Davangere", "08192-245678"),
        ("Shimoga PS", "Shimoga", "08182-245678"),
        ("Bellary PS", "Bellary", "08392-245678"),
    ]
    stations = []
    for name, dist, phone in stations_data:
        s = PoliceStation(station_name=name, district=dist, phone=phone)
        db.add(s)
        stations.append(s)
    db.commit()
    print("  Police Stations seeded")

    # ── Locations ──
    locations_data = [
        ("Koramangala 4th Block", "Bangalore", "Bangalore Urban", "12.9352", "77.6245"),
        ("HSR Layout Sector 2", "Bangalore", "Bangalore Urban", "12.9116", "77.6389"),
        ("Whitefield Main Road", "Bangalore", "Bangalore Urban", "12.9698", "77.7500"),
        ("JP Nagar 7th Phase", "Bangalore", "Bangalore Urban", "12.8880", "77.5850"),
        ("Indiranagar 100ft Road", "Bangalore", "Bangalore Urban", "12.9784", "77.6408"),
        ("Electronic City Phase 1", "Bangalore", "Bangalore Urban", "12.8456", "77.6602"),
        ("MG Road", "Mysore", "Mysore", "12.2958", "76.6394"),
        ("Saraswathipuram", "Mysore", "Mysore", "12.3125", "76.6394"),
        ("Vidyanagar", "Hubli", "Dharwad", "15.3647", "75.1240"),
        ("Hampankatta", "Mangalore", "Dakshina Kannada", "12.8780", "74.8430"),
        ("Camp Area", "Belgaum", "Belgaum", "15.8497", "74.4977"),
        ("Gandhi Chowk", "Gulbarga", "Gulbarga", "17.3297", "76.8367"),
        ("Pune-Bangalore Highway", "Davangere", "Davangere", "14.4644", "75.9918"),
        ("M.G. Road Shimoga", "Shimoga", "Shimoga", "13.9299", "75.5681"),
        ("Hospet Road", "Bellary", "Bellary", "15.1355", "76.9270"),
        ("Koramangala 5th Block", "Bangalore", "Bangalore Urban", "12.9320", "77.6230"),
        ("BTM Layout", "Bangalore", "Bangalore Urban", "12.9165", "77.6103"),
        ("Marathahalli", "Bangalore", "Bangalore Urban", "12.9592", "77.6974"),
        ("Hebbal", "Bangalore", "Bangalore Urban", "13.0358", "77.5970"),
        ("Jayanagar", "Bangalore", "Bangalore Urban", "12.9250", "77.5830"),
        ("Rajajinagar", "Bangalore", "Bangalore Urban", "12.9917", "77.5557"),
        ("Banashankari", "Bangalore", "Bangalore Urban", "12.9255", "77.5466"),
        ("Basavanagudi", "Bangalore", "Bangalore Urban", "12.9400", "77.5620"),
        ("Frazer Town", "Bangalore", "Bangalore Urban", "12.9970", "77.6120"),
        ("Shivajinagar", "Bangalore", "Bangalore Urban", "12.9830", "77.5860"),
    ]
    locations = []
    for addr, city, dist, lat, lng in locations_data:
        loc = Location(address=addr, city=city, district=dist, latitude=lat, longitude=lng)
        db.add(loc)
        locations.append(loc)
    db.commit()
    print("  Locations seeded")

    # ── Victims ──
    victims_data = [
        ("Rajesh Kumar", 35, "Male", "9876543210"),
        ("Priya Sharma", 28, "Female", "9876543211"),
        ("Mohammed Ali", 42, "Male", "9876543212"),
        ("Lakshmi Devi", 55, "Female", "9876543213"),
        ("Arjun Reddy", 30, "Male", "9876543214"),
        ("Sneha Patel", 24, "Female", "9876543215"),
        ("Vijay Singh", 38, "Male", "9876543216"),
        ("Anitha Raj", 31, "Female", "9876543217"),
        ("Karthik Nair", 27, "Male", "9876543218"),
        ("Deepa Krishnan", 45, "Female", "9876543219"),
        ("Suresh Babu", 50, "Male", "9876543220"),
        ("Meera Joshi", 33, "Female", "9876543221"),
        ("Ravi Teja", 29, "Male", "9876543222"),
        ("Pooja Verma", 26, "Female", "9876543223"),
        ("Ganesh Iyer", 40, "Male", "9876543224"),
        ("Kavitha S", 36, "Female", "9876543225"),
        ("Sanjay Rao", 44, "Male", "9876543226"),
        ("Divya Menon", 22, "Female", "9876543227"),
        ("Ramesh Chandra", 58, "Male", "9876543228"),
        ("Aisha Begum", 34, "Female", "9876543229"),
    ]
    victims = []
    for name, age, gender, phone in victims_data:
        v = Victim(name=name, age=age, gender=gender, phone=phone)
        db.add(v)
        victims.append(v)
    db.commit()
    print("  Victims seeded")

    # ── Offenders ──
    offenders_data = [
        ("Suresh Kumar", 32, "Male", "Wanted"),
        ("Firoz Khan", 28, "Male", "Arrested"),
        ("Ravi Shankar", 45, "Male", "On Bail"),
        ("Prakash Jha", 38, "Male", "Absconding"),
        ("Mohan Das", 50, "Male", "Convicted"),
        ("Anil Kapoor", 26, "Male", "Wanted"),
        ("Deepak Sharma", 35, "Male", "Arrested"),
        ("Nasser Hussain", 42, "Male", "Under Trial"),
        ("Venkatesh R", 30, "Male", "Wanted"),
        ("John Mathew", 33, "Male", "Released"),
        ("Rajesh Verma", 29, "Male", "Arrested"),
        ("Imran Pathan", 37, "Male", "Absconding"),
        ("Kumar Raju", 48, "Male", "Convicted"),
        ("Ashok Reddy", 31, "Male", "On Bail"),
        ("Tanveer Akhtar", 27, "Male", "Wanted"),
        ("Darshan Kumar", 34, "Male", "Arrested"),
        ("Vinod Gowda", 40, "Male", "Under Trial"),
        ("Zubair Ahmed", 25, "Male", "Wanted"),
        ("Naveen Prasad", 36, "Male", "Arrested"),
        ("Farhan Shah", 29, "Male", "Absconding"),
    ]
    offenders = []
    for name, age, gender, status in offenders_data:
        o = Offender(name=name, age=age, gender=gender, criminal_status=status)
        db.add(o)
        offenders.append(o)
    db.commit()
    print("  Offenders seeded")

    # ── Crimes ──
    crime_types = ["Theft", "Robbery", "Fraud", "Cyber Crime", "Assault",
                   "Burglary", "Murder", "Kidnapping", "Drug Offense"]
    statuses = ["Open", "Solved", "Open", "Solved", "Open", "Investigating",
                "Solved", "Open", "Investigating", "Solved"]
    crime_dates = [
        date(2025, 1, 15), date(2025, 2, 3), date(2025, 2, 20),
        date(2025, 3, 10), date(2025, 3, 25), date(2025, 4, 5),
        date(2025, 4, 18), date(2025, 5, 2), date(2025, 5, 15),
        date(2025, 6, 1), date(2025, 6, 20), date(2025, 7, 8),
        date(2025, 7, 25), date(2025, 8, 10), date(2025, 9, 5),
        date(2025, 9, 22), date(2025, 10, 12), date(2025, 11, 1),
        date(2025, 11, 20), date(2025, 12, 5),
        date(2026, 1, 8), date(2026, 1, 22), date(2026, 2, 14),
        date(2026, 2, 28), date(2026, 3, 15), date(2026, 3, 30),
        date(2026, 4, 12), date(2026, 5, 3), date(2026, 5, 18),
        date(2026, 6, 7), date(2026, 6, 25), date(2026, 7, 10),
        date(2026, 7, 20),
    ]
    crime_times = [
        time(10, 30), time(14, 15), time(22, 45), time(8, 0),
        time(16, 30), time(23, 10), time(11, 45), time(19, 20),
        time(3, 30), time(13, 0), time(21, 15), time(7, 45),
        time(15, 30), time(20, 0), time(9, 15), time(18, 45),
        time(12, 30), time(22, 0), time(6, 30), time(17, 15),
        time(11, 0), time(14, 30), time(23, 45), time(10, 15),
        time(16, 0), time(21, 30), time(8, 45), time(19, 0),
        time(13, 15), time(7, 0), time(15, 45), time(22, 30),
        time(11, 30),
    ]

    crimes = []
    for i in range(33):
        c = Crime(
            crime_type=crime_types[i % len(crime_types)],
            crime_date=crime_dates[i],
            crime_time=crime_times[i],
            status=statuses[i % len(statuses)],
            victim_id=victims[i % len(victims)].victim_id,
            offender_id=offenders[i % len(offenders)].offender_id,
            police_station_id=stations[i % len(stations)].station_id,
            location_id=locations[i % len(locations)].location_id,
        )
        db.add(c)
        crimes.append(c)
    db.commit()
    print("  Crimes seeded")

    # ── Evidence ──
    evidence_types = ["DNA Sample", "Fingerprint", "CCTV Footage", "Witness Statement",
                      "Digital Evidence", "Physical Evidence", "Forensic Report"]
    evidence_descriptions = [
        "DNA collected from crime scene",
        "Fingerprint found on surface",
        "CCTV footage from nearby camera",
        "Witness testimony recorded",
        "Digital forensics from phone",
        "Physical evidence recovered",
        "Forensic laboratory report",
    ]
    for i, crime in enumerate(crimes[:20]):
        e = Evidence(
            crime_id=crime.crime_id,
            evidence_type=evidence_types[i % len(evidence_types)],
            description=evidence_descriptions[i % len(evidence_descriptions)],
            collected_date=crime.crime_date,
        )
        db.add(e)
    db.commit()
    print("  Evidence seeded")

    print("\nDatabase seeded successfully!")
    print(f"  {len(users)} users")
    print(f"  {len(stations)} police stations")
    print(f"  {len(locations)} locations")
    print(f"  {len(victims)} victims")
    print(f"  {len(offenders)} offenders")
    print(f"  {len(crimes)} crimes")
    print(f"  20 evidence records")
    db.close()

if __name__ == "__main__":
    seed()

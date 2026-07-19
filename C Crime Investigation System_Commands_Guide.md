# Crime Investigation System - Complete Commands Guide

## Project Overview
A RESTful API built with FastAPI and MySQL for managing crime records.

---

## 1. Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py          # FastAPI server
│   ├── database.py      # MySQL connection
│   ├── models.py        # SQLAlchemy models
│   ├── schemas.py       # Pydantic schemas
│   ├── auth.py          # JWT authentication
│   ├── crud.py          # Database operations
│   └── routes/
│       ├── __init__.py
│       ├── crime.py     # Crime CRUD APIs
│       ├── victim.py    # Victim APIs
│       ├── offender.py  # Offender APIs
│       ├── dashboard.py # Dashboard stats
│       └── login.py     # Auth endpoints
├── requirements.txt
├── setup.sql           # Database setup
├── .env                # Config
└── README.md
```

---

## 2. Initial Setup Commands

### Navigate to Project
```bash
cd "C:\Users\sriku\OneDrive\Documents\Default Project\backend"
```

### Install Python Packages
```bash
pip install -r requirements.txt
```

### Create Database (Run once)
```bash
& "C:\Program Files\MySQL\MySQL Server 9.7\bin\mysql.exe" -u root -pSrikumar@2007 -e "SOURCE 'C:\Users\sriku\OneDrive\Documents\Default Project\backend\setup.sql';"
```

---

## 3. Daily Development Commands

### Start Python Backend Server
```bash
cd "C:\Users\sriku\OneDrive\Documents\Default Project\backend"
python -m uvicorn app.main:app --reload
```

### Stop Server
Press `Ctrl + C` in the terminal

### Access API Documentation
Open browser: http://localhost:8000/docs

---

## 4. MySQL Database Commands

### Login to MySQL
```bash
& "C:\Program Files\MySQL\MySQL Server 9.7\bin\mysql.exe" -u root -pSrikumar@2007
```

### Quick Commands (Without Login)
```bash
& "C:\Program Files\MySQL\MySQL Server 9.7\bin\mysql.exe" -u root -pSrikumar@2007 -e "SHOW DATABASES;"
& "C:\Program Files\MySQL\MySQL Server 9.7\bin\mysql.exe" -u root -pSrikumar@2007 -e "USE crime_investigation_db; SHOW TABLES;"
& "C:\Program Files\MySQL\MySQL Server 9.7\bin\mysql.exe" -u root -pSrikumar@2007 -e "USE crime_investigation_db; SELECT * FROM crime;"
```

### Useful SQL Queries
```sql
-- Show all databases
SHOW DATABASES;

-- Use the database
USE crime_investigation_db;

-- Show all tables
SHOW TABLES;

-- View data
SELECT * FROM crime;
SELECT * FROM victim;
SELECT * FROM offender;
SELECT * FROM users;

-- Count records
SELECT COUNT(*) FROM crime;
SELECT COUNT(*) FROM victim;
```

---

## 5. API Testing Commands (PowerShell)

### Register User
```powershell
$body = @{username="srikumar"; password="srikumar123"; role="admin"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://127.0.0.1:8000/register" -Method POST -Body $body -ContentType "application/json"
```

### Login and Get Token
```powershell
$body = @{username="srikumar"; password="srikumar123"} | ConvertTo-Json
$login = Invoke-RestMethod -Uri "http://127.0.0.1:8000/login" -Method POST -Body $body -ContentType "application/json"
$token = $login.access_token
Write-Output "TOKEN: $token"
```

### Add Victim
```powershell
$token = "YOUR_TOKEN_HERE"
$headers = @{Authorization="Bearer $token"}
$body = @{name="Ravi Kumar"; age=35; gender="Male"; phone="9876543210"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://127.0.0.1:8000/victim" -Method POST -Body $body -ContentType "application/json" -Headers $headers
```

### Add Offender
```powershell
$token = "YOUR_TOKEN_HERE"
$headers = @{Authorization="Bearer $token"}
$body = @{name="Suresh Reddy"; age=28; gender="Male"; criminal_status="Arrested"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://127.0.0.1:8000/offender" -Method POST -Body $body -ContentType "application/json" -Headers $headers
```

### Add Crime
```powershell
$token = "YOUR_TOKEN_HERE"
$headers = @{Authorization="Bearer $token"}
$body = @{crime_type="Theft"; crime_date="2026-07-19"; crime_time="14:30:00"; status="Open"; victim_id=1; offender_id=1; police_station_id=1; location_id=1} | ConvertTo-Json
Invoke-RestMethod -Uri "http://127.0.0.1:8000/crime" -Method POST -Body $body -ContentType "application/json" -Headers $headers
```

### Get Crime by ID
```powershell
$token = "YOUR_TOKEN_HERE"
$headers = @{Authorization="Bearer $token"}
Invoke-RestMethod -Uri "http://127.0.0.1:8000/crime/1" -Headers $headers
```

### Get All Crimes
```powershell
$token = "YOUR_TOKEN_HERE"
$headers = @{Authorization="Bearer $token"}
Invoke-RestMethod -Uri "http://127.0.0.1:8000/crimes" -Headers $headers
```

### Filter Crimes
```powershell
$token = "YOUR_TOKEN_HERE"
$headers = @{Authorization="Bearer $token"}
Invoke-RestMethod -Uri "http://127.0.0.1:8000/crimes?crime_type=Theft" -Headers $headers
```

### Update Crime
```powershell
$token = "YOUR_TOKEN_HERE"
$headers = @{Authorization="Bearer $token"}
$body = @{crime_type="Theft"; crime_date="2026-07-19"; crime_time="14:30:00"; status="Solved"; victim_id=1; offender_id=1; police_station_id=1; location_id=1} | ConvertTo-Json
Invoke-RestMethod -Uri "http://127.0.0.1:8000/crime/1" -Method PUT -Body $body -ContentType "application/json" -Headers $headers
```

### Delete Crime
```powershell
$token = "YOUR_TOKEN_HERE"
$headers = @{Authorization="Bearer $token"}
Invoke-RestMethod -Uri "http://127.0.0.1:8000/crime/1" -Method DELETE -Headers $headers
```

### Dashboard Summary
```powershell
$token = "YOUR_TOKEN_HERE"
$headers = @{Authorization="Bearer $token"}
Invoke-RestMethod -Uri "http://127.0.0.1:8000/dashboard/summary" -Headers $headers
```

---

## 6. Windows Service Commands

### Start MySQL Service
```bash
net start MySQL97
```

### Stop MySQL Service
```bash
net stop MySQL97
```

### Check MySQL Status
```bash
net start MySQL97
```

---

## 7. Git Commands

### Initialize Git
```bash
cd "C:\Users\sriku\OneDrive\Documents\Default Project"
git init
git add .
git commit -m "Initial commit"
```

### Push to GitHub
```bash
git remote add origin https://github.com/Srikumar2007/Srikumar-My-Profile.git
git branch -M main
git push -u origin main
```

---

## 8. API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /register | Register new user |
| POST | /login | Login and get token |
| POST | /crime | Create crime record |
| GET | /crime/{id} | Get crime by ID |
| GET | /crimes | Get all crimes (with filters) |
| PUT | /crime/{id} | Update crime record |
| DELETE | /crime/{id} | Delete crime record |
| POST | /victim | Create victim |
| GET | /victim/{id} | Get victim by ID |
| GET | /victims | Get all victims |
| POST | /offender | Create offender |
| GET | /offender/{id} | Get offender by ID |
| GET | /offenders | Get all offenders |
| GET | /dashboard/summary | Get statistics |
| GET | /dashboard/hotspots | Get crime hotspots |
| GET | /dashboard/monthly-trends | Get monthly trends |

---

## 9. Important URLs

- **API Documentation**: http://localhost:8000/docs
- **Backend Server**: http://localhost:8000
- **Profile Website**: https://srikumar2007.github.io/Srikumar-My-Profile/

---

## 10. Credentials

- **MySQL Password**: Srikumar@2007
- **GitHub Username**: Srikumar2007
- **API Base URL**: http://localhost:8000

---

## 11. Troubleshooting

### If MySQL Workbench Crashes
Use command line instead:
```bash
& "C:\Program Files\MySQL\MySQL Server 9.7\bin\mysql.exe" -u root -pSrikumar@2007
```

### If Server Won't Start
Check if port 8000 is in use:
```bash
netstat -ano | findstr :8000
```

### If Password Has Special Characters
URL-encode special characters:
- @ becomes %40
- Password: Srikumar@2007 becomes Srikumar%402007

---

## 12. Tech Stack

| Technology | Purpose |
|------------|---------|
| Python | Backend development |
| FastAPI | REST API development |
| MySQL | Database |
| SQLAlchemy | ORM |
| PyMySQL | Database connector |
| JWT | Authentication |
| Git | Version control |

---

*Document generated on: July 19, 2026*
*Project: Crime Investigation System*
*Author: Srikumar S*

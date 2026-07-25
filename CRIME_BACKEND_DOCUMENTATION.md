# Crime Investigation System - Backend Documentation

## 1. Overview

The Crime Investigation System is a RESTful API backend built with **FastAPI** and **MySQL**. It manages crime records, victims, offenders, police stations, and provides dashboard analytics. Authentication is handled via **JWT tokens** with **bcrypt** password hashing.

---

## 2. Technology Stack

| Component       | Technology                        |
|-----------------|-----------------------------------|
| Framework       | FastAPI                           |
| Database        | MySQL 9.7                         |
| ORM             | SQLAlchemy 2.0                    |
| Auth            | JWT (python-jose) + bcrypt        |
| Server          | Uvicorn                           |
| Python Version  | 3.13                              |

---

## 3. Project Structure

```
CRIME BACKEND/
├── backend/
│   ├── .env                          # Environment variables
│   ├── requirements.txt              # Python dependencies
│   ├── setup.sql                     # Database schema & seed data
│   └── app/
│       ├── main.py                   # FastAPI entry point
│       ├── database.py               # DB engine & session
│       ├── models.py                 # SQLAlchemy ORM models
│       ├── schemas.py                # Pydantic request/response models
│       ├── crud.py                   # Database CRUD operations
│       ├── auth.py                   # JWT authentication utilities
│       └── routes/
│           ├── login.py              # Auth endpoints
│           ├── crime.py              # Crime CRUD endpoints
│           ├── victim.py             # Victim CRUD endpoints
│           ├── offender.py           # Offender CRUD endpoints
│           └── dashboard.py          # Dashboard analytics endpoints
└── CRIME_BACKEND_DOCUMENTATION.md    # This file
```

---

## 4. Setup & Installation

### Prerequisites
- Python 3.13
- MySQL Server 9.7

### Step 1: Install Python Dependencies
```cmd
cd C:\Users\sriku\OneDrive\Documents\CRIME BACKEND
pip install -r backend\requirements.txt
```

### Step 2: Configure Environment Variables
Edit `backend/.env`:
```env
DATABASE_URL=mysql+pymysql://root:Srikumar%402007@localhost/crime_investigation_db
SECRET_KEY=your_secret_key_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Step 3: Setup Database
```cmd
"C:\Program Files\MySQL\MySQL Server 9.7\bin\mysql.exe" -u root -p
```
Enter password: `Srikumar@2007`, then:
```sql
SOURCE C:/Users/sriku/OneDrive/Documents/CRIME BACKEND/backend/setup.sql;
```
Type `exit` to quit MySQL.

### Step 4: Start the Backend Server
```cmd
cd C:\Users\sriku\OneDrive\Documents\CRIME BACKEND\backend
python -m uvicorn app.main:app --reload --port 8000
```

### Step 5: Access Swagger UI
Open your browser and go to:
```
http://localhost:8000/docs
```

---

## 5. Database Schema

### Tables

#### victim
| Column     | Type         | Constraints          |
|------------|--------------|----------------------|
| victim_id  | INT          | PRIMARY KEY, AUTO_INCREMENT |
| name       | VARCHAR(100) |                      |
| age        | INT          |                      |
| gender     | VARCHAR(20)  |                      |
| phone      | VARCHAR(15)  |                      |

#### offender
| Column          | Type         | Constraints          |
|-----------------|--------------|----------------------|
| offender_id     | INT          | PRIMARY KEY, AUTO_INCREMENT |
| name            | VARCHAR(100) |                      |
| age             | INT          |                      |
| gender          | VARCHAR(20)  |                      |
| criminal_status | VARCHAR(50)  |                      |

#### police_station
| Column        | Type         | Constraints          |
|---------------|--------------|----------------------|
| station_id    | INT          | PRIMARY KEY, AUTO_INCREMENT |
| station_name  | VARCHAR(100) |                      |
| district      | VARCHAR(100) |                      |
| phone         | VARCHAR(15)  |                      |

#### location
| Column      | Type         | Constraints          |
|-------------|--------------|----------------------|
| location_id | INT          | PRIMARY KEY, AUTO_INCREMENT |
| address     | VARCHAR(200) |                      |
| city        | VARCHAR(100) |                      |
| district    | VARCHAR(100) |                      |
| latitude    | VARCHAR(20)  |                      |
| longitude   | VARCHAR(20)  |                      |

#### crime (Central/Fact Table)
| Column            | Type         | Constraints          |
|-------------------|--------------|----------------------|
| crime_id          | INT          | PRIMARY KEY, AUTO_INCREMENT |
| crime_type        | VARCHAR(100) |                      |
| crime_date        | DATE         |                      |
| crime_time        | TIME         |                      |
| status            | VARCHAR(50)  |                      |
| victim_id         | INT          | FOREIGN KEY -> victim |
| offender_id       | INT          | FOREIGN KEY -> offender |
| police_station_id | INT          | FOREIGN KEY -> police_station |
| location_id       | INT          | FOREIGN KEY -> location |

#### evidence
| Column          | Type         | Constraints          |
|-----------------|--------------|----------------------|
| evidence_id     | INT          | PRIMARY KEY, AUTO_INCREMENT |
| crime_id        | INT          | FOREIGN KEY -> crime |
| evidence_type   | VARCHAR(100) |                      |
| description     | VARCHAR(200) |                      |
| collected_date  | DATE         |                      |

#### vehicle
| Column      | Type         | Constraints          |
|-------------|--------------|----------------------|
| vehicle_id  | INT          | PRIMARY KEY, AUTO_INCREMENT |
| plate_number| VARCHAR(20)  |                      |
| model       | VARCHAR(100) |                      |
| color       | VARCHAR(50)  |                      |
| owner_name  | VARCHAR(100) |                      |

#### phone
| Column      | Type         | Constraints          |
|-------------|--------------|----------------------|
| phone_id    | INT          | PRIMARY KEY, AUTO_INCREMENT |
| phone_number| VARCHAR(15)  |                      |
| owner_name  | VARCHAR(100) |                      |
| imei        | VARCHAR(20)  |                      |

#### users
| Column        | Type         | Constraints          |
|---------------|--------------|----------------------|
| user_id       | INT          | PRIMARY KEY, AUTO_INCREMENT |
| username      | VARCHAR(100) | UNIQUE               |
| password_hash | VARCHAR(200) |                      |
| role          | VARCHAR(50)  |                      |

### Entity Relationships
```
Victim ----< Crime >---- Offender
                |
PoliceStation --< Crime >-- Location
                |
            Evidence (1:N)

Vehicle  (standalone, no API)
Phone    (standalone, no API)
User     (standalone, auth only)
```

---

## 6. Authentication

### Flow
1. Register a user via `POST /register`
2. Login via `POST /login` with username and password
3. Receive a JWT access token (valid for 30 minutes)
4. Use the token in the `Authorization` header for all protected endpoints:
   ```
   Authorization: Bearer <your_token>
   ```

### Credentials
- **Default Admin**: `admin` / `admin123` (pre-seeded in database)

---

## 7. API Endpoints

### Root

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/` | No | Health check - returns welcome message |

### Authentication

| Method | Path | Auth | Request Body | Response | Description |
|--------|------|------|-------------|----------|-------------|
| POST | `/login` | No | `{ "username": str, "password": str }` | `{ "access_token": str, "token_type": "bearer" }` | Login and get JWT token |
| POST | `/register` | No | `{ "username": str, "password": str, "role": str }` | `{ "message": "User registered successfully" }` | Register new user |

### Victim

| Method | Path | Auth | Request Body | Response | Description |
|--------|------|------|-------------|----------|-------------|
| POST | `/victim` | Yes | `{ "name": str, "age": int, "gender": str, "phone": str }` | VictimResponse | Create a new victim |
| GET | `/victim/{victim_id}` | Yes | - | VictimResponse | Get victim by ID |
| GET | `/victims` | Yes | Query: skip, limit | List[VictimResponse] | List all victims |

### Offender

| Method | Path | Auth | Request Body | Response | Description |
|--------|------|------|-------------|----------|-------------|
| POST | `/offender` | Yes | `{ "name": str, "age": int, "gender": str, "criminal_status": str }` | OffenderResponse | Create a new offender |
| GET | `/offender/{offender_id}` | Yes | - | OffenderResponse | Get offender by ID |
| GET | `/offenders` | Yes | Query: skip, limit | List[OffenderResponse] | List all offenders |

### Crime

| Method | Path | Auth | Request Body | Response | Description |
|--------|------|------|-------------|----------|-------------|
| POST | `/crime` | Yes | `{ "crime_type": str, "crime_date": date, "crime_time": time, "status": str, "victim_id": int, "offender_id": int, "police_station_id": int, "location_id": int }` | CrimeResponse | Create a new crime |
| GET | `/crime/{crime_id}` | Yes | - | CrimeResponse | Get crime by ID |
| GET | `/crimes` | Yes | Query: skip, limit, crime_type, district, status | List[CrimeResponse] | List crimes with filters |
| PUT | `/crime/{crime_id}` | Yes | CrimeCreate body | CrimeResponse | Update a crime |
| DELETE | `/crime/{crime_id}` | Yes | - | `{ "message": "Crime deleted successfully" }` | Delete a crime |

### Dashboard

| Method | Path | Auth | Response | Description |
|--------|------|------|----------|-------------|
| GET | `/dashboard/summary` | Yes | `{ "total_crimes": int, "open_cases": int, "solved_cases": int, "total_victims": int, "total_offenders": int }` | Crime statistics summary |
| GET | `/dashboard/hotspots` | Yes | `[{ "district": str, "count": int }]` | Crime count by district |
| GET | `/dashboard/monthly-trends` | Yes | `[{ "month": int, "count": int }]` | Crime count by month |

---

## 8. Quick Start Checklist

- [ ] MySQL is running
- [ ] Database `crime_investigation_db` is created (run `setup.sql`)
- [ ] Python dependencies installed (`pip install -r backend/requirements.txt`)
- [ ] Backend server started (`python -m uvicorn app.main:app --reload --port 8000`)
- [ ] Swagger UI opened in browser (`http://localhost:8000/docs`)

---

## 9. Common Commands Reference

| Action | Command (Command Prompt) |
|--------|--------------------------|
| Start MySQL | `"C:\Program Files\MySQL\MySQL Server 9.7\bin\mysql.exe" -u root -p` |
| Stop MySQL | `exit` |
| Start Server | `cd backend` then `python -m uvicorn app.main:app --reload --port 8000` |
| Stop Server | `Ctrl+C` |
| View Swagger UI | Open `http://localhost:8000/docs` in browser |
| View API Docs | Open `http://localhost:8000/redoc` in browser |

---

## 10. Default Admin Credentials

| Field    | Value    |
|----------|----------|
| Username | admin    |
| Password | admin123 |
| Role     | admin    |

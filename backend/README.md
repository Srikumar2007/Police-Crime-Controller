# Crime Investigation System Backend

A RESTful API built with FastAPI and MySQL for managing crime records.

## Setup Instructions

### 1. Install Requirements

```bash
cd backend
pip install -r requirements.txt
```

### 2. Setup MySQL Database

1. Open MySQL Workbench
2. Run the `setup.sql` file to create the database and tables
3. Update the `.env` file with your MySQL password

### 3. Run the Server

```bash
cd backend
uvicorn app.main:app --reload
```

### 4. Access API Documentation

Open http://localhost:8000/docs in your browser

## API Endpoints

### Authentication
- POST /login - Login and get JWT token
- POST /register - Register new user

### Crime
- POST /crime - Create new crime record
- GET /crime/{id} - Get crime by ID
- GET /crimes - Get all crimes (with filters)
- PUT /crime/{id} - Update crime record
- DELETE /crime/{id} - Delete crime record

### Victim
- POST /victim - Create new victim
- GET /victim/{id} - Get victim by ID
- GET /victims - Get all victims

### Offender
- POST /offender - Create new offender
- GET /offender/{id} - Get offender by ID
- GET /offenders - Get all offenders

### Dashboard
- GET /dashboard/summary - Get crime statistics
- GET /dashboard/hotspots - Get crime hotspots by district
- GET /dashboard/monthly-trends - Get monthly crime trends

## Tech Stack

- **Backend**: FastAPI
- **Database**: MySQL
- **ORM**: SQLAlchemy
- **Authentication**: JWT

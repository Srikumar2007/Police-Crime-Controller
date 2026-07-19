from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routes import crime, victim, offender, dashboard, login

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Crime Investigation System API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(login.router, tags=["Authentication"])
app.include_router(crime.router, tags=["Crime"])
app.include_router(victim.router, tags=["Victim"])
app.include_router(offender.router, tags=["Offender"])
app.include_router(dashboard.router, tags=["Dashboard"])

@app.get("/")
def root():
    return {"message": "Crime Investigation System API"}

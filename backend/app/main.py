from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .api.api import api_router
from .db.database import Base, engine

# This will create the database tables if they don't exist
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Course Registration Management System API",
    description="API for managing course registrations.",
    version="0.1.0"
)

# CORS (Cross-Origin Resource Sharing)
origins = [
    "http://localhost",
    "http://localhost:3000", # Default React port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    """A simple endpoint to check if the API is running."""
    return {"message": "Welcome to the CRMS API!"}

app.include_router(api_router, prefix="/api/v1")

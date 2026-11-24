
from fastapi import FastAPI
from sqlalchemy import text

from app.database import engine

app = FastAPI(
    title="Expense Splitter API",
    description="Backend API for Expense Splitter",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Expense Splitter Backend is running!",
        "status": "success"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.get("/health/db")
def database_health():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "success",
            "database": "connected"
        }

    except Exception as error:
        return {
            "status": "error",
            "database": "disconnected",
            "detail": str(error)
        }

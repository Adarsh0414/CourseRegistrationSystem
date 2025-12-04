from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# For this example, we'll use SQLite.
# The format is: sqlite:///./<database_file_name>.db
SQLALCHEMY_DATABASE_URL = "sqlite:///./crms.db"

# The engine is the entry point to the database.
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    # connect_args is needed only for SQLite
    connect_args={"check_same_thread": False}
)

# Each instance of the SessionLocal class will be a database session.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# This will be used as a base class for our database models.
Base = declarative_base()

# Dependency to get a DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

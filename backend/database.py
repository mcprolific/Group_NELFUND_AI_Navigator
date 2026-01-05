
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from pymysql.constants import CLIENT
from dotenv import load_dotenv
import os

load_dotenv()

DBHOST = os.getenv("DBHOST", "localhost")
DBPORT = int(os.getenv("DBPORT", 3306))
DBUSER = os.getenv("DBUSER", "root")
DBPASSWORD = os.getenv("DBPASSWORD", "")
DBNAME = os.getenv("DBNAME", "nelfund_ai")

DATABASE_URL = f"mysql+pymysql://{DBUSER}:{DBPASSWORD}@{DBHOST}:{DBPORT}/{DBNAME}"

engine = create_engine(
    DATABASE_URL,
    connect_args={"client_flag": CLIENT.MULTI_STATEMENTS},
    pool_pre_ping=True,
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Initialize tables
def init_db():
    with engine.begin() as conn:
        # Eligibility Table
        conn.execute(text("""
        CREATE TABLE IF NOT EXISTS eligibility (
            id INT AUTO_INCREMENT PRIMARY KEY,
            institution_type VARCHAR(50),
            level VARCHAR(20),
            eligible BOOLEAN DEFAULT FALSE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        """))
        print("Database initialized with table: eligibility")

init_db()

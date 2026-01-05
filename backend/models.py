
from sqlalchemy import Column, Integer, String, Boolean
from database import Base

class Eligibility(Base):
    __tablename__ = "eligibility"

    id = Column(Integer, primary_key=True, index=True)
    institution_type = Column(String(50), index=True)
    level = Column(String(20), index=True)
    eligible = Column(Boolean, default=False)

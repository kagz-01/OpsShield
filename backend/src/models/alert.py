from sqlalchemy import Column, String, DateTime, Integer, JSON
from datetime import datetime
from src.core.database import Base

class AlertModel(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    priority = Column(String, index=True)
    rule = Column(String)
    output = Column(String)
    source = Column(String)
    hostname = Column(String)
    event_time = Column(DateTime, default=datetime.utcnow)
    raw_data = Column(JSON, nullable=True)

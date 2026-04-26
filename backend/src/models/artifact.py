from sqlalchemy import Column, String, DateTime, Boolean, Integer
from datetime import datetime
from src.core.database import Base

class ArtifactModel(Base):
    __tablename__ = "artifacts"

    id = Column(Integer, primary_key=True, index=True)
    image_hash = Column(String, unique=True, index=True, nullable=False)
    sbom_hash = Column(String, nullable=False)
    builder_id = Column(String, nullable=False)
    registered_at = Column(DateTime, default=datetime.utcnow)
    is_valid = Column(Boolean, default=True)
    blockchain_tx_hash = Column(String, nullable=True) # Anchoring reference
    provenance_url = Column(String, nullable=True) # SLSA reference

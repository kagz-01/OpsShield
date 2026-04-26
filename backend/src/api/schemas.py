from pydantic import BaseModel
from typing import Optional

class ArtifactBase(BaseModel):
    image_hash: str
    sbom_hash: str
    builder_id: str
    provenance_url: Optional[str] = None

class ArtifactCreate(ArtifactBase):
    pass

class ArtifactUpdate(BaseModel):
    is_valid: Optional[bool] = None
    blockchain_tx_hash: Optional[str] = None

class ArtifactResponse(ArtifactBase):
    id: int
    is_valid: bool
    blockchain_tx_hash: Optional[str] = None
    provenance_url: Optional[str] = None

    class Config:
        from_attributes = True

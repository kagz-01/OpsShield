from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from src.core.database import engine, Base, get_db
from src.models.artifact import ArtifactModel
from src.models.alert import AlertModel
from src.api.schemas import ArtifactCreate, ArtifactResponse, AlertIngest, AlertView
from src.core.blockchain import blockchain_service

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="OpsShield DevSecOps API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

async def anchor_to_blockchain(image_hash: str, sbom_hash: str, builder_id: str, db: Session):
    """
    Background task to anchor the artifact hash to the blockchain.
    """
    print(f"DEBUG: Starting blockchain anchoring for {image_hash}")
    # In a real scenario, you'd get the contract address and private key from env/vault
    # For Milestone 1/2, we simulate or use a local Hardhat account
    try:
        # tx_hash = blockchain_service.register_artifact(image_hash, sbom_hash, builder_id, "PRIVATE_KEY_HERE")
        # For now, let's just log it and update the DB with a mock hash
        mock_tx_hash = f"0xmock_{image_hash[:10]}"
        
        db_artifact = db.query(ArtifactModel).filter(ArtifactModel.image_hash == image_hash).first()
        if db_artifact:
            db_artifact.blockchain_tx_hash = mock_tx_hash
            db.commit()
            print(f"DEBUG: Anchored {image_hash} with TX {mock_tx_hash}")
    except Exception as e:
        print(f"ERROR: Blockchain anchoring failed: {e}")

@app.get("/")
def read_root():
    return {"status": "OpsShield API Active", "version": "0.1.0"}

@app.post("/artifacts/", response_model=ArtifactResponse)
def create_artifact(
    artifact: ArtifactCreate, 
    background_tasks: BackgroundTasks, 
    db: Session = Depends(get_db)
):
    db_artifact = db.query(ArtifactModel).filter(ArtifactModel.image_hash == artifact.image_hash).first()
    if db_artifact:
        raise HTTPException(status_code=400, detail="Artifact already registered")
    
    new_artifact = ArtifactModel(
        image_hash=artifact.image_hash,
        sbom_hash=artifact.sbom_hash,
        builder_id=artifact.builder_id,
        provenance_url=artifact.provenance_url
    )
    db.add(new_artifact)
    db.commit()
    db.refresh(new_artifact)
    
    # Trigger blockchain anchoring in the background
    background_tasks.add_task(
        anchor_to_blockchain, 
        artifact.image_hash, 
        artifact.sbom_hash, 
        artifact.builder_id,
        db
    )
    
    return new_artifact

@app.get("/artifacts/", response_model=List[ArtifactResponse])
def list_artifacts(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(ArtifactModel).offset(skip).limit(limit).all()

@app.get("/artifacts/{image_hash}", response_model=ArtifactResponse)
def get_artifact(image_hash: str, db: Session = Depends(get_db)):
    artifact = db.query(ArtifactModel).filter(ArtifactModel.image_hash == image_hash).first()
    if not artifact:
        raise HTTPException(status_code=404, detail="Artifact not found")
    return artifact

@app.post("/alerts/")
def ingest_alert(alert: AlertIngest, db: Session = Depends(get_db)):
    new_alert = AlertModel(
        priority=alert.priority,
        rule=alert.rule,
        output=alert.output,
        source=alert.source,
        hostname=alert.hostname
    )
    db.add(new_alert)
    db.commit()
    db.refresh(new_alert)
    return {"status": "Alert Ingested", "id": new_alert.id}

@app.get("/alerts/", response_model=List[AlertView])
def list_alerts(limit: int = 50, db: Session = Depends(get_db)):
    return db.query(AlertModel).order_by(AlertModel.event_time.desc()).limit(limit).all()

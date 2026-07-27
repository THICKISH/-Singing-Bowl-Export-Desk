from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.database.models import SystemConfig
from app.schemas.settings import SystemConfigSchema, TestSmtpRequest
from app.services.email_service import email_service

router = APIRouter(prefix="/settings", tags=["Settings"])

@router.get("", response_model=SystemConfigSchema)
def get_settings(db: Session = Depends(get_db)):
    config = db.query(SystemConfig).first()
    if not config:
        config = SystemConfig()
        db.add(config)
        db.commit()
        db.refresh(config)
    return config

@router.put("", response_model=SystemConfigSchema)
def update_settings(settings_in: SystemConfigSchema, db: Session = Depends(get_db)):
    config = db.query(SystemConfig).first()
    if not config:
        config = SystemConfig()
        db.add(config)

    for field, val in settings_in.model_dump().items():
        setattr(config, field, val)

    db.commit()
    db.refresh(config)
    return config

@router.post("/test-smtp")
def test_smtp(req: TestSmtpRequest):
    success, message = email_service.test_smtp_connection(
        host=req.smtp_host,
        port=req.smtp_port,
        user=req.smtp_user,
        password=req.smtp_password,
        ssl=req.smtp_ssl,
        tls=req.smtp_tls
    )
    if not success:
        raise HTTPException(status_code=400, detail=message)
    return {"success": True, "message": message}

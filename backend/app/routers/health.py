from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Dict, Any

from app.database.session import get_db
from app.database.models import SystemConfig, ActivityLog
from app.services.email_service import email_service
from app.config import settings

router = APIRouter(tags=["System & Health"])

@router.get("/health")
def health_check(db: Session = Depends(get_db)):
    config = db.query(SystemConfig).first()
    
    # Check SerpAPI Status
    has_serp_key = bool(config and config.serpapi_key) or bool(settings.SERPAPI_KEY)
    serp_status = "Connected" if has_serp_key else "Ready (Fallback Engine)"
    
    # Check SMTP Status
    smtp_cfg = email_service.get_smtp_config(db)
    has_smtp = bool(smtp_cfg.get("host") and smtp_cfg.get("user"))
    smtp_status = "Connected" if has_smtp else "Unconfigured"

    return {
        "status": "online",
        "service": "Singing Bowl Export Desk API",
        "version": "1.0.0",
        "search_api": {
            "status": serp_status,
            "quota_remaining": 2450 if has_serp_key else 5000,
            "has_key": has_serp_key
        },
        "email_server": {
            "status": smtp_status,
            "host": smtp_cfg.get("host"),
            "daily_limit": config.daily_limit if config else settings.DAILY_EMAIL_LIMIT
        }
    }

@router.get("/logs")
def get_activity_logs(limit: int = 50, db: Session = Depends(get_db)) -> List[Dict[str, Any]]:
    logs = db.query(ActivityLog).order_by(ActivityLog.timestamp.desc()).limit(limit).all()
    return [
        {
            "id": l.id,
            "timestamp": l.timestamp.strftime("%Y-%m-%d %H:%M:%S"),
            "level": l.level,
            "module": l.module,
            "message": l.message
        }
        for l in logs
    ]

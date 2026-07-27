from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any

from app.database.session import get_db
from app.schemas.campaign import (
    CampaignCreate, CampaignResponse,
    SendTestEmailRequest, SendBulkEmailRequest
)
from app.services.email_service import email_service
from app.database.models import Campaign

router = APIRouter(prefix="/email", tags=["Email"])

@router.post("/test")
def send_test_email(req: SendTestEmailRequest, db: Session = Depends(get_db)):
    success, msg = email_service.send_single_email(
        db,
        recipient_email=req.recipient_email,
        subject=req.subject,
        body_html=req.body_html
    )
    if not success:
        raise HTTPException(status_code=400, detail=msg)
    return {"message": msg, "success": True}

@router.post("/send-campaign")
def send_campaign(req: SendBulkEmailRequest, db: Session = Depends(get_db)):
    if not req.lead_ids:
        raise HTTPException(status_code=400, detail="No lead IDs selected for campaign")

    result = email_service.execute_campaign(
        db=db,
        lead_ids=req.lead_ids,
        subject_template=req.subject,
        body_html_template=req.body_html,
        campaign_name=req.campaign_name or "Direct Outreach"
    )

    if not result.get("success"):
        raise HTTPException(status_code=400, detail=result.get("message", "Campaign execution failed"))

    return result

@router.get("/campaigns", response_model=List[CampaignResponse])
def get_campaigns(db: Session = Depends(get_db)):
    return db.query(Campaign).order_by(Campaign.id.desc()).all()

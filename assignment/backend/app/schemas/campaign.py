from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class CampaignCreate(BaseModel):
    name: str
    subject: str
    body_html: str
    lead_ids: Optional[List[int]] = []

class CampaignResponse(BaseModel):
    id: int
    name: str
    subject: str
    body_html: str
    status: str
    total_leads: int
    sent_count: int
    success_count: int
    failed_count: int
    created_at: datetime

    class Config:
        from_attributes = True


class SendTestEmailRequest(BaseModel):
    recipient_email: str
    subject: str
    body_html: str

class SendBulkEmailRequest(BaseModel):
    lead_ids: List[int]
    subject: str
    body_html: str
    campaign_name: Optional[str] = "Quick Campaign"

from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class LeadBase(BaseModel):
    business_name: str
    website: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    country: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    address: Optional[str] = None
    category: Optional[str] = None
    linkedin: Optional[str] = None
    facebook: Optional[str] = None
    instagram: Optional[str] = None
    twitter: Optional[str] = None
    rating: Optional[float] = 0.0
    reviews: Optional[int] = 0
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    status: Optional[str] = "New"
    contacted: Optional[bool] = False
    email_sent: Optional[bool] = False

class LeadCreate(LeadBase):
    pass

class LeadUpdate(BaseModel):
    business_name: Optional[str] = None
    website: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    country: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    address: Optional[str] = None
    category: Optional[str] = None
    linkedin: Optional[str] = None
    facebook: Optional[str] = None
    instagram: Optional[str] = None
    twitter: Optional[str] = None
    rating: Optional[float] = None
    reviews: Optional[int] = None
    status: Optional[str] = None
    contacted: Optional[bool] = None
    email_sent: Optional[bool] = None

class LeadResponse(LeadBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class LeadBulkAction(BaseModel):
    lead_ids: List[int]
    action: str  # delete, mark_contacted, reset_status

class PaginatedLeadsResponse(BaseModel):
    leads: List[LeadResponse]
    total: int
    page: int
    size: int
    pages: int

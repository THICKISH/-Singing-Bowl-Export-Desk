from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional, List, Dict
import math
import re

from app.database.session import get_db
from app.database.models import Lead, ActivityLog
from app.schemas.lead import (
    LeadResponse, LeadCreate, LeadUpdate,
    PaginatedLeadsResponse, LeadBulkAction
)
from app.services.lead_service import lead_service

router = APIRouter(prefix="/leads", tags=["Leads"])

EMAIL_REGEX = re.compile(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$')

@router.get("", response_model=PaginatedLeadsResponse)
def get_leads(
    page: int = Query(1, ge=1),
    size: int = Query(10, ge=1, le=100),
    search: Optional[str] = None,
    country: Optional[str] = None,
    status: Optional[str] = None,
    sort_by: str = Query("id"),
    sort_order: str = Query("desc"),
    db: Session = Depends(get_db)
):
    leads, total = lead_service.get_leads(
        db, page=page, size=size, search=search,
        country=country, status=status, sort_by=sort_by, sort_order=sort_order
    )
    pages = math.ceil(total / size) if size > 0 else 1
    return PaginatedLeadsResponse(
        leads=leads,
        total=total,
        page=page,
        size=size,
        pages=pages
    )

@router.post("", response_model=LeadResponse)
def create_lead(lead_in: LeadCreate, db: Session = Depends(get_db)):
    return lead_service.create_lead(db, lead_in)

@router.get("/{lead_id}", response_model=LeadResponse)
def get_lead(lead_id: int, db: Session = Depends(get_db)):
    lead = lead_service.get_lead_by_id(db, lead_id)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead

@router.put("/{lead_id}", response_model=LeadResponse)
def update_lead(lead_id: int, lead_in: LeadUpdate, db: Session = Depends(get_db)):
    updated = lead_service.update_lead(db, lead_id, lead_in)
    if not updated:
        raise HTTPException(status_code=404, detail="Lead not found")
    return updated

@router.delete("/{lead_id}")
def delete_lead(lead_id: int, db: Session = Depends(get_db)):
    success = lead_service.delete_lead(db, lead_id)
    if not success:
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"message": "Lead deleted successfully", "id": lead_id}

@router.post("/bulk")
def bulk_action(action_in: LeadBulkAction, db: Session = Depends(get_db)):
    affected = lead_service.bulk_action(db, action_in.lead_ids, action_in.action)
    return {"message": f"Action '{action_in.action}' executed successfully", "affected": affected}

@router.post("/verify-emails")
def verify_emails(lead_ids: Optional[List[int]] = None, db: Session = Depends(get_db)):
    """Validate email format and update lead status to Verified or Invalid."""
    query = db.query(Lead)
    if lead_ids:
        query = query.filter(Lead.id.in_(lead_ids))

    leads = query.all()
    verified_count = 0
    invalid_count = 0

    for lead in leads:
        if lead.email and EMAIL_REGEX.match(lead.email.strip()):
            lead.status = "Verified"
            verified_count += 1
        else:
            lead.status = "Failed"
            invalid_count += 1

    db.commit()
    log = ActivityLog(level="SUCCESS", module="Database", message=f"Verified {len(leads)} leads: {verified_count} valid, {invalid_count} failed.")
    db.add(log)
    db.commit()

    return {"message": f"Verified {len(leads)} leads", "verified": verified_count, "failed": invalid_count}

@router.post("/retry-failed")
def retry_failed_leads(db: Session = Depends(get_db)):
    """Reset status of failed leads so they can be retried."""
    updated = db.query(Lead).filter(Lead.status == "Failed").update(
        {Lead.status: "New", Lead.contacted: False, Lead.email_sent: False},
        synchronize_session=False
    )
    db.commit()
    log = ActivityLog(level="INFO", module="Database", message=f"Reset {updated} failed leads for retry.")
    db.add(log)
    db.commit()
    return {"message": f"Reset {updated} failed leads for retry.", "count": updated}

@router.delete("/reset/all")
def reset_all_leads(db: Session = Depends(get_db)):
    count = lead_service.reset_all_leads(db)
    return {"message": "All leads deleted", "count": count}

from sqlalchemy.orm import Session
from sqlalchemy import or_, and_, desc, asc
from typing import List, Tuple, Optional
from datetime import datetime
from app.database.models import Lead, ActivityLog
from app.schemas.lead import LeadCreate, LeadUpdate

class LeadService:
    @staticmethod
    def get_leads(
        db: Session,
        page: int = 1,
        size: int = 10,
        search: Optional[str] = None,
        country: Optional[str] = None,
        status: Optional[str] = None,
        sort_by: str = "id",
        sort_order: str = "desc"
    ) -> Tuple[List[Lead], int]:
        query = db.query(Lead)

        if search:
            search_pattern = f"%{search}%"
            query = query.filter(
                or_(
                    Lead.business_name.ilike(search_pattern),
                    Lead.email.ilike(search_pattern),
                    Lead.website.ilike(search_pattern),
                    Lead.category.ilike(search_pattern),
                    Lead.city.ilike(search_pattern)
                )
            )

        if country and country != "All Countries":
            query = query.filter(Lead.country == country)

        if status and status != "All Statuses":
            query = query.filter(Lead.status == status)

        total = query.count()

        # Sorting
        sort_column = getattr(Lead, sort_by, Lead.id)
        if sort_order == "desc":
            query = query.order_by(desc(sort_column))
        else:
            query = query.order_by(asc(sort_column))

        # Pagination
        offset = (page - 1) * size
        leads = query.offset(offset).limit(size).all()
        return leads, total

    @staticmethod
    def create_lead(db: Session, lead_data: LeadCreate) -> Lead:
        # Check duplicate by website or business name
        existing = db.query(Lead).filter(
            or_(
                and_(Lead.website.isnot(None), Lead.website == lead_data.website),
                Lead.business_name == lead_data.business_name
            )
        ).first()

        if existing:
            # Update existing lead fields if missing
            for field, val in lead_data.model_dump(exclude_unset=True).items():
                if val and getattr(existing, field) is None:
                    setattr(existing, field, val)
            existing.updated_at = datetime.utcnow()
            db.commit()
            db.refresh(existing)
            return existing

        db_lead = Lead(**lead_data.model_dump())
        db.add(db_lead)
        db.commit()
        db.refresh(db_lead)
        return db_lead

    @staticmethod
    def get_lead_by_id(db: Session, lead_id: int) -> Optional[Lead]:
        return db.query(Lead).filter(Lead.id == lead_id).first()

    @staticmethod
    def update_lead(db: Session, lead_id: int, lead_update: LeadUpdate) -> Optional[Lead]:
        lead = db.query(Lead).filter(Lead.id == lead_id).first()
        if not lead:
            return None

        update_data = lead_update.model_dump(exclude_unset=True)
        for key, val in update_data.items():
            setattr(lead, key, val)

        lead.updated_at = datetime.utcnow()
        db.commit()
        db.refresh(lead)
        return lead

    @staticmethod
    def delete_lead(db: Session, lead_id: int) -> bool:
        lead = db.query(Lead).filter(Lead.id == lead_id).first()
        if not lead:
            return False
        db.delete(lead)
        db.commit()
        return True

    @staticmethod
    def bulk_action(db: Session, lead_ids: List[int], action: str) -> int:
        if action == "delete":
            deleted = db.query(Lead).filter(Lead.id.in_(lead_ids)).delete(synchronize_session=False)
            db.commit()
            log = ActivityLog(level="WARNING", module="Database", message=f"Bulk deleted {deleted} leads.")
            db.add(log)
            db.commit()
            return deleted

        elif action == "mark_contacted":
            updated = db.query(Lead).filter(Lead.id.in_(lead_ids)).update(
                {Lead.contacted: True, Lead.status: "Contacted"},
                synchronize_session=False
            )
            db.commit()
            return updated

        elif action == "reset_status":
            updated = db.query(Lead).filter(Lead.id.in_(lead_ids)).update(
                {Lead.contacted: False, Lead.email_sent: False, Lead.status: "New"},
                synchronize_session=False
            )
            db.commit()
            return updated

        return 0

    @staticmethod
    def reset_all_leads(db: Session) -> int:
        count = db.query(Lead).delete()
        db.commit()
        log = ActivityLog(level="WARNING", module="Database", message="Database reset: deleted all leads.")
        db.add(log)
        db.commit()
        return count

lead_service = LeadService()

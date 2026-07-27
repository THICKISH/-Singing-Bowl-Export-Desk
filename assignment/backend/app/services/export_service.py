import pandas as pd
import io
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database.models import Lead

class ExportService:
    @staticmethod
    def generate_leads_csv(
        db: Session,
        lead_ids: Optional[List[int]] = None,
        country: Optional[str] = None,
        status: Optional[str] = None,
        only_contacted: bool = False,
        only_failed: bool = False
    ) -> bytes:
        """Filter leads and generate custom CSV content using Pandas."""
        query = db.query(Lead)

        if lead_ids:
            query = query.filter(Lead.id.in_(lead_ids))

        if country and country != "All Countries":
            query = query.filter(Lead.country == country)

        if status and status != "All Statuses":
            query = query.filter(Lead.status == status)

        if only_contacted:
            query = query.filter(Lead.contacted == True)

        if only_failed:
            query = query.filter(Lead.status == "Failed")

        leads = query.all()

        data = []
        for l in leads:
            data.append({
                "ID": l.id,
                "Business Name": l.business_name,
                "Website": l.website or "",
                "Email": l.email or "",
                "Phone": l.phone or "",
                "Country": l.country or "",
                "City": l.city or "",
                "State": l.state or "",
                "Address": l.address or "",
                "Category": l.category or "",
                "LinkedIn": l.linkedin or "",
                "Facebook": l.facebook or "",
                "Instagram": l.instagram or "",
                "Twitter": l.twitter or "",
                "Rating": l.rating or 0.0,
                "Reviews": l.reviews or 0,
                "Status": l.status,
                "Contacted": "Yes" if l.contacted else "No",
                "Email Sent": "Yes" if l.email_sent else "No",
                "Created At": l.created_at.strftime("%Y-%m-%d %H:%M:%S") if l.created_at else ""
            })

        df = pd.DataFrame(data)
        if df.empty:
            df = pd.DataFrame(columns=[
                "ID", "Business Name", "Website", "Email", "Phone", "Country",
                "City", "State", "Address", "Category", "LinkedIn", "Facebook",
                "Instagram", "Twitter", "Rating", "Reviews", "Status", "Contacted",
                "Email Sent", "Created At"
            ])

        output = io.BytesIO()
        df.to_csv(output, index=False, encoding="utf-8-sig")
        return output.getvalue()

export_service = ExportService()

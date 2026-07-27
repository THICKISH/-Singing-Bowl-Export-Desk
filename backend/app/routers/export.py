from fastapi import APIRouter, Depends, Query
from fastapi.responses import Response
from sqlalchemy.orm import Session
from typing import Optional, List

from app.database.session import get_db
from app.services.export_service import export_service

router = APIRouter(prefix="/export", tags=["Export"])

@router.get("/csv")
def export_leads_csv(
    country: Optional[str] = None,
    status: Optional[str] = None,
    only_contacted: bool = False,
    only_failed: bool = False,
    ids: Optional[str] = None,
    db: Session = Depends(get_db)
):
    lead_ids = [int(i) for i in ids.split(",")] if ids else None

    csv_bytes = export_service.generate_leads_csv(
        db,
        lead_ids=lead_ids,
        country=country,
        status=status,
        only_contacted=only_contacted,
        only_failed=only_failed
    )

    filename = f"singing_bowl_leads_export.csv"
    return Response(
        content=csv_bytes,
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )

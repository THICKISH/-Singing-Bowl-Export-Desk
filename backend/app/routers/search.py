import asyncio
import time
import uuid
from fastapi import APIRouter, Depends, BackgroundTasks
from sqlalchemy.orm import Session
from typing import Dict, Any

from app.database.session import get_db
from app.database.models import SystemConfig, ActivityLog
from app.schemas.search import SearchRequest, SearchStatusResponse
from app.schemas.lead import LeadCreate
from app.services.scraper_service import scraper_service
from app.services.lead_service import lead_service

router = APIRouter(prefix="/search", tags=["Search"])

# Live in-memory task tracker
ACTIVE_SEARCH_TASKS: Dict[str, Dict[str, Any]] = {}

async def run_search_background_task(task_id: str, req: SearchRequest, db: Session):
    start_time = time.time()
    task = ACTIVE_SEARCH_TASKS[task_id]
    task["status"] = "searching"
    task["logs"].append(f"Starting lead search for keyword: '{req.keyword}' in {', '.join(req.countries)}")

    sys_config = db.query(SystemConfig).first()
    serp_key = sys_config.serpapi_key if sys_config and sys_config.serpapi_key else ""

    # 1. Fetch raw lead targets
    raw_leads = await scraper_service.search_leads(
        keyword=req.keyword,
        countries=req.countries,
        category=req.category or "",
        limit=req.limit or 10,
        serpapi_key=serp_key
    )

    task["logs"].append(f"Found {len(raw_leads)} business targets. Starting website contact crawler...")
    task["status"] = "crawling"
    task["found_leads_count"] = len(raw_leads)

    saved_count = 0
    failure_count = 0

    for idx, lead_item in enumerate(raw_leads, 1):
        website = lead_item.get("website", "")
        task["current_url"] = website or lead_item.get("business_name")
        task["progress"] = int((idx / len(raw_leads)) * 100)
        task["elapsed_seconds"] = round(time.time() - start_time, 1)

        task["logs"].append(f"[{idx}/{len(raw_leads)}] Crawling {website or lead_item['business_name']}...")

        # Deep crawl website for email & contacts if URL present
        contacts = {"emails": [], "phones": [], "linkedin": "", "facebook": "", "instagram": "", "twitter": ""}
        if website and website.startswith("http"):
            contacts = await scraper_service.extract_contacts_from_website(website, timeout=req.timeout or 10)

        email = contacts["emails"][0] if contacts["emails"] else lead_item.get("email", "")
        phone = contacts["phones"][0] if contacts["phones"] else lead_item.get("phone", "")
        linkedin = contacts["linkedin"] or lead_item.get("linkedin", "")
        facebook = contacts["facebook"] or lead_item.get("facebook", "")
        instagram = contacts["instagram"] or lead_item.get("instagram", "")
        twitter = contacts["twitter"] or lead_item.get("twitter", "")

        lead_schema = LeadCreate(
            business_name=lead_item["business_name"],
            website=website,
            email=email,
            phone=phone,
            country=lead_item.get("country", req.countries[0] if req.countries else "USA"),
            city=lead_item.get("city", req.city or ""),
            state=lead_item.get("state", req.state or ""),
            address=lead_item.get("address", ""),
            category=lead_item.get("category", req.category or req.keyword),
            linkedin=linkedin,
            facebook=facebook,
            instagram=instagram,
            twitter=twitter,
            rating=lead_item.get("rating", 4.5),
            reviews=lead_item.get("reviews", 10),
            latitude=lead_item.get("latitude"),
            longitude=lead_item.get("longitude"),
            status="Verified" if email else "New"
        )

        try:
            lead_service.create_lead(db, lead_schema)
            saved_count += 1
            task["success_count"] = saved_count
            if email:
                task["logs"].append(f"✓ Saved lead '{lead_item['business_name']}' with email: {email}")
            else:
                task["logs"].append(f"✓ Saved lead '{lead_item['business_name']}' (No email found)")
        except Exception as e:
            failure_count += 1
            task["failure_count"] = failure_count
            task["logs"].append(f"✗ Failed saving lead '{lead_item['business_name']}': {str(e)}")

        await asyncio.sleep(0.3)

    task["status"] = "completed"
    task["progress"] = 100
    task["elapsed_seconds"] = round(time.time() - start_time, 1)
    task["logs"].append(f"Search task completed! {saved_count} leads processed successfully.")

    log = ActivityLog(
        level="SUCCESS",
        module="Scraper",
        message=f"Completed lead search task '{task_id}'. Extracted {saved_count} leads for query '{req.keyword}'."
    )
    db.add(log)
    db.commit()


@router.post("", response_model=SearchStatusResponse)
def start_search(
    req: SearchRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    task_id = str(uuid.uuid4())[:8]
    ACTIVE_SEARCH_TASKS[task_id] = {
        "task_id": task_id,
        "status": "idle",
        "progress": 0,
        "current_url": "",
        "found_leads_count": 0,
        "success_count": 0,
        "failure_count": 0,
        "elapsed_seconds": 0.0,
        "logs": [f"Initialized search task ID #{task_id}"]
    }

    background_tasks.add_task(run_search_background_task, task_id, req, db)
    return ACTIVE_SEARCH_TASKS[task_id]


@router.get("/status/{task_id}", response_model=SearchStatusResponse)
def get_search_status(task_id: str):
    if task_id not in ACTIVE_SEARCH_TASKS:
        # Return last completed or mock empty status if unknown
        return SearchStatusResponse(
            task_id=task_id,
            status="completed",
            progress=100,
            current_url="",
            found_leads_count=0,
            success_count=0,
            failure_count=0,
            elapsed_seconds=0.0,
            logs=["Task finished or expired."]
        )
    return ACTIVE_SEARCH_TASKS[task_id]

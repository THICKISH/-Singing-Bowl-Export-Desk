import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import settings
from app.database.session import init_db, SessionLocal
from app.database.models import Lead, SystemConfig, ActivityLog
from app.routers import (
    leads_router, search_router, email_router,
    analytics_router, export_router, settings_router, health_router
)

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("singing_bowl")

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Enterprise Lead Generation & Email Outreach SaaS Platform for Singing Bowl Export Desk",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Global exception caught on {request.url}: {exc}")
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal Server Error", "error": str(exc)}
    )

# Include Routers
app.include_router(health_router, prefix=settings.API_V1_STR)
app.include_router(leads_router, prefix=settings.API_V1_STR)
app.include_router(search_router, prefix=settings.API_V1_STR)
app.include_router(email_router, prefix=settings.API_V1_STR)
app.include_router(analytics_router, prefix=settings.API_V1_STR)
app.include_router(export_router, prefix=settings.API_V1_STR)
app.include_router(settings_router, prefix=settings.API_V1_STR)

@app.on_event("startup")
def startup_event():
    logger.info("Initializing database tables...")
    init_db()

    # Seed initial config & sample leads if empty
    db = SessionLocal()
    try:
        if db.query(SystemConfig).count() == 0:
            default_config = SystemConfig(
                serpapi_key=settings.SERPAPI_KEY,
                smtp_host=settings.SMTP_HOST,
                smtp_port=settings.SMTP_PORT,
                smtp_user=settings.SMTP_USER,
                smtp_password=settings.SMTP_PASSWORD,
                daily_limit=settings.DAILY_EMAIL_LIMIT
            )
            db.add(default_config)
            db.commit()

        if db.query(Lead).count() == 0:
            from app.services.scraper_service import DEMO_LEADS_DATABASE
            from app.schemas.lead import LeadCreate
            from app.services.lead_service import lead_service

            logger.info("Seeding initial demo leads for Singing Bowl Export Desk...")
            for demo_item in DEMO_LEADS_DATABASE:
                lead_in = LeadCreate(**demo_item)
                lead_service.create_lead(db, lead_in)

            log = ActivityLog(
                level="INFO",
                module="System",
                message="Initialized Singing Bowl Export Desk system with seed demo leads."
            )
            db.add(log)
            db.commit()

    except Exception as e:
        logger.error(f"Error seeding database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)

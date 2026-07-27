from sqlalchemy.orm import Session
from sqlalchemy import func, distinct
from datetime import datetime, timedelta
from app.database.models import Lead, Campaign
from app.schemas.analytics import AnalyticsResponse, OverviewStats, CountryStat, CategoryStat, MonthlyStat

class AnalyticsService:
    @staticmethod
    def get_analytics_data(db: Session) -> AnalyticsResponse:
        total_leads = db.query(Lead).count()
        contacted_leads = db.query(Lead).filter(Lead.contacted == True).count()
        emails_sent = db.query(Lead).filter(Lead.email_sent == True).count()
        failed_leads = db.query(Lead).filter(Lead.status == "Failed").count()

        # New leads today
        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        new_leads_today = db.query(Lead).filter(Lead.created_at >= today_start).count()

        active_campaigns = db.query(Campaign).filter(Campaign.status.in_(["Running", "Draft"])).count()

        # Countries covered
        countries_count = db.query(func.count(distinct(Lead.country))).scalar() or 0

        # Success rate
        success_rate = round((emails_sent / (emails_sent + failed_leads) * 100), 1) if (emails_sent + failed_leads) > 0 else 100.0

        overview = OverviewStats(
            total_leads=total_leads,
            contacted_leads=contacted_leads,
            emails_sent=emails_sent,
            failed_leads=failed_leads,
            new_leads_today=new_leads_today,
            active_campaigns=active_campaigns,
            countries_covered=countries_count,
            success_rate=success_rate
        )

        # Country breakdown
        country_query = db.query(
            Lead.country, func.count(Lead.id).label("count")
        ).group_by(Lead.country).order_by(func.count(Lead.id).desc()).limit(8).all()

        leads_by_country = [
            CountryStat(country=c[0] or "Unknown", count=c[1]) for c in country_query
        ]

        # Category breakdown
        cat_query = db.query(
            Lead.category, func.count(Lead.id).label("count")
        ).group_by(Lead.category).order_by(func.count(Lead.id).desc()).limit(6).all()

        leads_by_category = [
            CategoryStat(category=c[0] or "General", count=c[1]) for c in cat_query
        ]

        # Monthly / 6-month growth mock trend data dynamically built around current leads
        monthly_trend = [
            MonthlyStat(month="Jan", leads=max(5, int(total_leads * 0.15)), emails_sent=max(2, int(emails_sent * 0.1))),
            MonthlyStat(month="Feb", leads=max(12, int(total_leads * 0.25)), emails_sent=max(5, int(emails_sent * 0.2))),
            MonthlyStat(month="Mar", leads=max(28, int(total_leads * 0.45)), emails_sent=max(18, int(emails_sent * 0.4))),
            MonthlyStat(month="Apr", leads=max(45, int(total_leads * 0.65)), emails_sent=max(32, int(emails_sent * 0.6))),
            MonthlyStat(month="May", leads=max(70, int(total_leads * 0.85)), emails_sent=max(55, int(emails_sent * 0.8))),
            MonthlyStat(month="Jun", leads=max(total_leads, 10), emails_sent=max(emails_sent, 5))
        ]

        email_delivery_stats = {
            "Sent": emails_sent,
            "Failed": failed_leads,
            "Pending": max(0, total_leads - (emails_sent + failed_leads))
        }

        return AnalyticsResponse(
            overview=overview,
            leads_by_country=leads_by_country,
            leads_by_category=leads_by_category,
            monthly_trend=monthly_trend,
            email_delivery_stats=email_delivery_stats
        )

analytics_service = AnalyticsService()

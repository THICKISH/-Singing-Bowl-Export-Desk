from pydantic import BaseModel
from typing import List, Dict, Any

class CountryStat(BaseModel):
    country: str
    count: int

class CategoryStat(BaseModel):
    category: str
    count: int

class MonthlyStat(BaseModel):
    month: str
    leads: int
    emails_sent: int

class OverviewStats(BaseModel):
    total_leads: int
    contacted_leads: int
    emails_sent: int
    failed_leads: int
    new_leads_today: int
    active_campaigns: int
    countries_covered: int
    success_rate: float

class AnalyticsResponse(BaseModel):
    overview: OverviewStats
    leads_by_country: List[CountryStat]
    leads_by_category: List[CategoryStat]
    monthly_trend: List[MonthlyStat]
    email_delivery_stats: Dict[str, int]

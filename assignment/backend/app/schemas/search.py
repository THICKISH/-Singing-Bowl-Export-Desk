from pydantic import BaseModel
from typing import List, Optional

class SearchRequest(BaseModel):
    keyword: str
    countries: List[str] = ["USA"]
    category: Optional[str] = None
    limit: Optional[int] = 10
    seed_urls: Optional[List[str]] = []
    language: Optional[str] = "en"
    city: Optional[str] = None
    state: Optional[str] = None
    zip_code: Optional[str] = None
    search_depth: Optional[int] = 1
    exact_match: Optional[bool] = False
    email_verification: Optional[bool] = True
    include_social: Optional[bool] = True
    extract_phone: Optional[bool] = True
    website_crawl_depth: Optional[int] = 2
    timeout: Optional[int] = 15

class SearchStatusResponse(BaseModel):
    task_id: str
    status: str  # idle, searching, crawling, completed, failed
    progress: int  # 0 to 100
    current_url: Optional[str] = None
    found_leads_count: int = 0
    success_count: int = 0
    failure_count: int = 0
    elapsed_seconds: float = 0.0
    logs: List[str] = []

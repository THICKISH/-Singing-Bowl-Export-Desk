from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text
from datetime import datetime
from app.database.session import Base

class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True, index=True)
    business_name = Column(String(255), index=True, nullable=False)
    website = Column(String(500), nullable=True)
    email = Column(String(255), index=True, nullable=True)
    phone = Column(String(100), nullable=True)
    country = Column(String(100), index=True, nullable=True)
    city = Column(String(100), nullable=True)
    state = Column(String(100), nullable=True)
    address = Column(Text, nullable=True)
    category = Column(String(150), nullable=True)
    
    # Social links
    linkedin = Column(String(500), nullable=True)
    facebook = Column(String(500), nullable=True)
    instagram = Column(String(500), nullable=True)
    twitter = Column(String(500), nullable=True)
    
    # Metrics & Location
    rating = Column(Float, default=0.0)
    reviews = Column(Integer, default=0)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    
    # Workflow status
    status = Column(String(50), default="New", index=True) # New, Contacted, Verified, Failed
    contacted = Column(Boolean, default=False)
    email_sent = Column(Boolean, default=False)
    email_sent_at = Column(DateTime, nullable=True)
    
    # Meta
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class Campaign(Base):
    __tablename__ = "campaigns"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    subject = Column(String(500), nullable=False)
    body_html = Column(Text, nullable=False)
    status = Column(String(50), default="Draft") # Draft, Running, Completed, Paused
    total_leads = Column(Integer, default=0)
    sent_count = Column(Integer, default=0)
    success_count = Column(Integer, default=0)
    failed_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)


class SystemConfig(Base):
    __tablename__ = "system_configs"

    id = Column(Integer, primary_key=True, index=True)
    serpapi_key = Column(String(255), nullable=True)
    smtp_host = Column(String(255), nullable=True)
    smtp_port = Column(Integer, default=587)
    smtp_user = Column(String(255), nullable=True)
    smtp_password = Column(String(255), nullable=True)
    smtp_ssl = Column(Boolean, default=False)
    smtp_tls = Column(Boolean, default=True)
    daily_limit = Column(Integer, default=500)
    auto_save = Column(Boolean, default=True)
    theme = Column(String(25), default="dark")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class ActivityLog(Base):
    __tablename__ = "activity_logs"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    level = Column(String(20), default="INFO") # INFO, SUCCESS, WARNING, ERROR
    module = Column(String(50), default="System") # Scraper, Email, Database, API
    message = Column(Text, nullable=False)

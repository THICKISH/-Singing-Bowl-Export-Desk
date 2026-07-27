from pydantic import BaseModel
from typing import Optional

class SystemConfigSchema(BaseModel):
    serpapi_key: Optional[str] = ""
    smtp_host: Optional[str] = "smtp.gmail.com"
    smtp_port: Optional[int] = 587
    smtp_user: Optional[str] = ""
    smtp_password: Optional[str] = ""
    smtp_ssl: Optional[bool] = False
    smtp_tls: Optional[bool] = True
    daily_limit: Optional[int] = 500
    auto_save: Optional[bool] = True
    theme: Optional[str] = "dark"

    class Config:
        from_attributes = True


class TestSmtpRequest(BaseModel):
    smtp_host: str
    smtp_port: int
    smtp_user: str
    smtp_password: str
    smtp_ssl: bool = False
    smtp_tls: bool = True

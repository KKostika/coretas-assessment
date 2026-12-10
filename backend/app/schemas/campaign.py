from datetime import date
from pydantic import BaseModel


class UnifiedCampaign(BaseModel):
    platform: str

    campaign_id: str
    campaign_name: str

    campaign_type: str
    status: str

    date: date

    spend: float
    impressions: int
    clicks: int
    ctr: float

    conversions: float
    conversion_value: float | None = None 

    currency: str
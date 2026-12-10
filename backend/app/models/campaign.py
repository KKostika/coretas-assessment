from datetime import date

from sqlmodel import SQLModel, Field


class Campaign(SQLModel, table=True):

    id: int | None = Field(
        default=None,
        primary_key=True
    )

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
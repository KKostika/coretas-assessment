from fastapi import APIRouter
from sqlmodel import Session, select

from app.database.database import engine
from app.models.campaign import Campaign
from app.insights.rules import (
    find_low_ctr_campaign,
)

router = APIRouter()


@router.get("/insights")
def get_insights():

    with Session(engine) as session:

        campaigns = session.exec(
            select(Campaign)
        ).all()

        top_spend = max(
            campaigns,
            key=lambda c: c.spend,
        )

        best_ctr = max(
            campaigns,
            key=lambda c: c.ctr,
        )

        best_conversion_value = max(
            campaigns,
            key=lambda c: c.conversion_value
            or 0,
        )

        low_ctr_insight = (
            find_low_ctr_campaign(
                campaigns
            )
        )

        return {
            "top_spend_campaign": {
                "name": top_spend.campaign_name,
                "spend": top_spend.spend,
            },
            "best_ctr_campaign": {
                "name": best_ctr.campaign_name,
                "ctr": best_ctr.ctr,
            },
            "best_conversion_value_campaign": {
                "name": best_conversion_value.campaign_name,
                "conversion_value": best_conversion_value.conversion_value,
            },
            "low_ctr_insight": low_ctr_insight,
        }
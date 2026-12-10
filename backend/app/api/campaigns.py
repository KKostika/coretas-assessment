from fastapi import APIRouter
from sqlmodel import Session, select

from app.database.database import engine
from app.models.campaign import Campaign

router = APIRouter()


@router.get("/campaigns")
def get_campaigns(
    platform: str | None = None
):

    with Session(engine) as session:

        statement = select(Campaign)

        if platform:
            statement = statement.where(
                Campaign.platform == platform
            )

        campaigns = session.exec(
            statement
        ).all()

        return campaigns


@router.get("/totals")
def get_totals():

    with Session(engine) as session:

        campaigns = session.exec(
            select(Campaign)
        ).all()

        total_spend = sum(
            c.spend for c in campaigns
        )

        total_impressions = sum(
            c.impressions for c in campaigns
        )

        total_clicks = sum(
            c.clicks for c in campaigns
        )

        total_conversions = sum(
            c.conversions for c in campaigns
        )

        total_conversion_value = sum(
            c.conversion_value or 0
            for c in campaigns
        )

        return {
            "spend": round(total_spend, 2),
            "impressions": total_impressions,
            "clicks": total_clicks,
            "conversions": total_conversions,
            "conversion_value": round(
                total_conversion_value,
                2
            ),
        }
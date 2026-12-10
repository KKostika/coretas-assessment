from datetime import date

from fastapi import APIRouter
from sqlmodel import Session

from app.database.database import engine
from app.models.campaign import Campaign

from app.schemas.planner import CampaignPlan

from app.mappers.google_mapper import map_to_google
from app.mappers.meta_mapper import map_to_meta

router = APIRouter()


@router.post("/create-campaigns")
def create_campaigns(
    plan: CampaignPlan
):

    google_payload = map_to_google(plan)

    meta_payload = map_to_meta(plan)

    with Session(engine) as session:

        google_campaign = Campaign(
            platform="google",
            campaign_id="g_12345",
            campaign_name="Google Created Campaign",
            campaign_type="pmax",
            status="created",
            date=date.today(),
            spend=0,
            impressions=0,
            clicks=0,
            ctr=0,
            conversions=0,
            conversion_value=0,
            currency="EUR",
        )

        meta_campaign = Campaign(
            platform="meta",
            campaign_id="m_67890",
            campaign_name="Meta Created Campaign",
            campaign_type=plan.objective,
            status="created",
            date=date.today(),
            spend=0,
            impressions=0,
            clicks=0,
            ctr=0,
            conversions=0,
            conversion_value=0,
            currency="EUR",
        )

        session.add(google_campaign)
        session.add(meta_campaign)

        session.commit()

    return {
        "google": {
            "status": "created",
            "request": google_payload
        },
        "meta": {
            "status": "created",
            "request": meta_payload
        }
    }
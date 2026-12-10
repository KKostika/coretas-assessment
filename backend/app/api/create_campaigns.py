import os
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
    plan: CampaignPlan,
):

    google_payload = map_to_google(plan)

    meta_payload = map_to_meta(plan)

    simulate_google_failure = (
        os.getenv(
            "SIMULATE_GOOGLE_FAILURE",
            "false",
        ).lower()
        == "true"
    )

    simulate_meta_failure = (
        os.getenv(
            "SIMULATE_META_FAILURE",
            "false",
        ).lower()
        == "true"
    )

    google_status = (
        "failed"
        if simulate_google_failure
        else "created"
    )

    meta_status = (
        "failed"
        if simulate_meta_failure
        else "created"
    )

    with Session(engine) as session:

        google_campaign = Campaign(
            platform="google",
            campaign_id="g_12345",
            campaign_name="Google Created Campaign",
            campaign_type="pmax",
            status=google_status,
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
            status=meta_status,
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
            "status": google_status,
            "request": google_payload,
        },
        "meta": {
            "status": meta_status,
            "request": meta_payload,
        },
    }
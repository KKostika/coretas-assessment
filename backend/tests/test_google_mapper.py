from app.mappers.google_mapper import map_to_google
from app.schemas.planner import (
    CampaignPlan,
    Creative
)


def test_google_mapper():

    plan = CampaignPlan(
        objective="sales",
        daily_budget=100,
        geo=["GR"],
        product_categories=["running shoes"],
        budget_split={
            "google": 60,
            "meta": 40
        },
        creative=Creative(
            headlines=["Headline 1"],
            descriptions=["Description 1"],
            primary_text="Primary text"
        ),
        keywords=["running shoes"]
    )

    result = map_to_google(plan)

    assert result["campaign_type"] == "PERFORMANCE_MAX"
    assert result["budget"] == 60
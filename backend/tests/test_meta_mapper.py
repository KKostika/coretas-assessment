from app.mappers.meta_mapper import map_to_meta
from app.schemas.planner import (
    CampaignPlan,
    Creative
)


def test_meta_mapper():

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

    result = map_to_meta(plan)

    assert result["budget"] == 40
    assert result["objective"] == "sales"
from app.schemas.planner import CampaignRequest
from app.services.planner_service import generate_plan


def test_generate_plan():

    request = CampaignRequest(
        objective="sales",
        daily_budget=100,
        product_categories=[
            "running shoes"
        ]
    )

    plan = generate_plan(request)

    assert plan.budget_split["google"] == 60
    assert plan.budget_split["meta"] == 40
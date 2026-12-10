from app.schemas.planner import (
    CampaignRequest,
    CampaignPlan,
    Creative
)


def generate_plan(
    request: CampaignRequest,
) -> CampaignPlan:

    google_budget = round(
        request.daily_budget * 0.6,
        2
    )

    meta_budget = round(
        request.daily_budget * 0.4,
        2
    )

    return CampaignPlan(
        objective=request.objective,

        daily_budget=request.daily_budget,

        geo=[request.country],

        product_categories=request.product_categories,

        budget_split={
            "google": google_budget,
            "meta": meta_budget,
        },

        creative=Creative(
            headlines=[
                "Shop Sports Gear",
                "Discover New Products",
                "Train Better Today"
            ],
            descriptions=[
                "Quality products for athletes",
                "Find top sports equipment"
            ],
            primary_text=(
                "Discover premium sports products "
                "for your next workout."
            )
        ),

        keywords=request.product_categories,
    )
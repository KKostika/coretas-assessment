from app.schemas.planner import CampaignPlan


def map_to_meta(
    plan: CampaignPlan,
) -> dict:

    return {
        "objective": plan.objective,

        "budget": plan.budget_split["meta"],

        "geo": plan.geo,

        "targeting": "BROAD",

        "ad": {
            "primary_text":
                plan.creative.primary_text,

            "headline":
                plan.creative.headlines[0],

            "image":
                "placeholder.jpg",
        }
    }
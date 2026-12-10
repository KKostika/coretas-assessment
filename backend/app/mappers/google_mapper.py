from app.schemas.planner import CampaignPlan


def map_to_google(
    plan: CampaignPlan,
) -> dict:

    return {
        "campaign_type": "PERFORMANCE_MAX",

        "budget": plan.budget_split["google"],

        "bidding": "MAXIMIZE_CONVERSION_VALUE",

        "asset_group": {
            "headlines": plan.creative.headlines,
            "descriptions": plan.creative.descriptions,
        },

        "final_url": "https://example.com"
    }

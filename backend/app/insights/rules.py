from app.models.campaign import Campaign


def find_low_ctr_campaign(
    campaigns: list[Campaign]
):

    eligible = [
        c
        for c in campaigns
        if c.impressions >= 1000
    ]

    if not eligible:
        return None

    avg_ctr = (
        sum(c.ctr for c in eligible)
        / len(eligible)
    )

    for campaign in eligible:

        if campaign.ctr < avg_ctr / 2:

            return {
                "campaign_id":
                    campaign.campaign_id,

                "issue":
                    f"Low CTR on {campaign.platform}",

                "suggestion":
                    "Review creatives and targeting",

                "reason":
                    f"CTR {campaign.ctr:.2%} vs avg {avg_ctr:.2%}"
            }

    return None

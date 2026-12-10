from app.schemas.campaign import UnifiedCampaign
from app.normalizers.constants import (
    META_CAMPAIGN_TYPE_MAP,
    META_STATUS_MAP
)


def normalize_meta_row(row: dict) -> UnifiedCampaign:

    impressions = int(row["impressions"])
    clicks = int(row["clicks"])

    ctr = 0 if impressions == 0 else clicks / impressions

    objective = row["objective"]

    if objective == "OUTCOME_SALES":

        conversions = float(
            row["actions:offsite_conversion.fb_pixel_purchase"]
        )

        conversion_value = float(
            row["action_values:offsite_conversion.fb_pixel_purchase"]
        )

    else:

        conversions = float(
            row["actions:lead"] or 0
        )

        conversion_value = None

    return UnifiedCampaign(
        platform="meta",

        campaign_id=row["campaign_id"],
        campaign_name=row["campaign_name"],

        campaign_type=META_CAMPAIGN_TYPE_MAP[objective],

        status=META_STATUS_MAP[
            row["effective_status"]
        ],

        date=row["date_start"],

        spend=float(row["spend"]),

        impressions=impressions,
        clicks=clicks,
        ctr=ctr,

        conversions=conversions,
        conversion_value=conversion_value,

        currency=row["account_currency"]
    )
from app.schemas.campaign import UnifiedCampaign
from app.normalizers.constants import (
    GOOGLE_CAMPAIGN_TYPE_MAP,
    GOOGLE_STATUS_MAP
)


def normalize_google_row(row: dict) -> UnifiedCampaign:

    impressions = int(row["metrics"]["impressions"])
    clicks = int(row["metrics"]["clicks"])

    ctr = 0 if impressions == 0 else clicks / impressions

    return UnifiedCampaign(
        platform="google",

        campaign_id=row["campaign"]["id"],
        campaign_name=row["campaign"]["name"],

        campaign_type=GOOGLE_CAMPAIGN_TYPE_MAP[
            row["campaign"]["advertisingChannelType"]
        ],

        status=GOOGLE_STATUS_MAP[
            row["campaign"]["status"]
        ],

        date=row["segments"]["date"],

        spend=float(row["metrics"]["costMicros"]) / 1_000_000,

        impressions=impressions,
        clicks=clicks,
        ctr=ctr,

        conversions=float(row["metrics"]["conversions"]),

        conversion_value=float(
            row["metrics"]["conversionsValue"]
        ),

        currency=row["customer"]["currencyCode"]
    )

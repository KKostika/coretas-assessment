from app.models.campaign import Campaign
from app.insights.rules import (
    find_low_ctr_campaign
)


def test_find_low_ctr_campaign():

    campaigns = [
        Campaign(
            platform="google",
            campaign_id="1",
            campaign_name="A",
            campaign_type="search",
            status="active",
            date="2026-01-01",
            spend=100,
            impressions=5000,
            clicks=200,
            ctr=0.04,
            conversions=10,
            conversion_value=100,
            currency="EUR",
        ),
        Campaign(
            platform="meta",
            campaign_id="2",
            campaign_name="B",
            campaign_type="sales",
            status="active",
            date="2026-01-01",
            spend=100,
            impressions=5000,
            clicks=20,
            ctr=0.004,
            conversions=10,
            conversion_value=100,
            currency="EUR",
        ),
    ]

    result = find_low_ctr_campaign(
        campaigns
    )

    assert result is not None
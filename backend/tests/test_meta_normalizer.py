from app.normalizers.meta_normalizer import normalize_meta_row


def test_meta_normalizer_sales():

    row = {
        "campaign_id": "12345",
        "campaign_name": "Sales | Running Shoes",
        "objective": "OUTCOME_SALES",
        "effective_status": "ACTIVE",

        "date_start": "2026-11-16",

        "spend": "183.65",
        "impressions": "20878",
        "clicks": "476",

        "actions:offsite_conversion.fb_pixel_purchase": "5",
        "action_values:offsite_conversion.fb_pixel_purchase": "451.08",

        "account_currency": "EUR"
    }

    campaign = normalize_meta_row(row)

    assert campaign.platform == "meta"
    assert campaign.campaign_id == "12345"

    assert campaign.campaign_type == "sales"
    assert campaign.status == "active"

    assert campaign.spend == 183.65
    assert campaign.impressions == 20878
    assert campaign.clicks == 476

    assert campaign.conversions == 5.0
    assert campaign.conversion_value == 451.08

    assert campaign.currency == "EUR"
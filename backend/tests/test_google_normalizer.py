from app.normalizers.google_normalizer import normalize_google_row


def test_google_normalizer():

    row = {
        "customer": {
            "currencyCode": "EUR"
        },
        "campaign": {
            "id": "123",
            "name": "PMax | Running Shoes",
            "advertisingChannelType": "PERFORMANCE_MAX",
            "status": "ENABLED"
        },
        "metrics": {
            "costMicros": "36600000",
            "impressions": "1000",
            "clicks": "100",
            "conversions": 5.0,
            "conversionsValue": 500.0
        },
        "segments": {
            "date": "2026-11-16"
        }
    }

    campaign = normalize_google_row(row)

    assert campaign.platform == "google"
    assert campaign.campaign_id == "123"
    assert campaign.spend == 36.6
    assert campaign.impressions == 1000
    assert campaign.clicks == 100
from pathlib import Path

from app.loaders.google_loader import load_google_ads


DATA_DIR = Path(__file__).resolve().parents[2] / "data"


def test_google_loader():

    rows = load_google_ads(
        DATA_DIR / "google_ads_campaigns.json"
    )

    assert isinstance(rows, list)
    assert len(rows) > 0

    first_row = rows[0]

    assert "campaign" in first_row
    assert "metrics" in first_row
    assert "customer" in first_row
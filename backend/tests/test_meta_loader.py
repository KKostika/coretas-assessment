from pathlib import Path

from app.loaders.meta_loader import load_meta_ads


DATA_DIR = Path(__file__).resolve().parents[2] / "data"


def test_meta_loader():

    rows = load_meta_ads(
        DATA_DIR / "meta_ads_insights.csv"
    )

    assert isinstance(rows, list)
    assert len(rows) > 0
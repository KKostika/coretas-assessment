from pathlib import Path

from sqlmodel import Session

from app.database.database import create_db, engine
from app.models.campaign import Campaign

from app.loaders.google_loader import load_google_ads
from app.loaders.meta_loader import load_meta_ads

from app.normalizers.google_normalizer import normalize_google_row
from app.normalizers.meta_normalizer import normalize_meta_row


ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"


def seed_google(session: Session):

    rows = load_google_ads(
        DATA_DIR / "google_ads_campaigns.json"
    )

    for row in rows:

        campaign = normalize_google_row(row)

        db_campaign = Campaign(
            **campaign.model_dump()
        )

        session.add(db_campaign)

    print(f"Inserted {len(rows)} Google rows")


def seed_meta(session: Session):

    rows = load_meta_ads(
        DATA_DIR / "meta_ads_insights.csv"
    )

    for row in rows:

        campaign = normalize_meta_row(row)

        db_campaign = Campaign(
            **campaign.model_dump()
        )

        session.add(db_campaign)

    print(f"Inserted {len(rows)} Meta rows")


def main():

    create_db()

    with Session(engine) as session:

        seed_google(session)
        seed_meta(session)

        session.commit()

    print("Database seeding completed.")


if __name__ == "__main__":
    main()

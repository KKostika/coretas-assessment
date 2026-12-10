from fastapi import APIRouter
from sqlmodel import Session, select

from app.database.database import engine
from app.models.campaign import Campaign

router = APIRouter()


@router.get("/campaigns")
def get_campaigns():

    with Session(engine) as session:

        campaigns = session.exec(
            select(Campaign)
        ).all()

        return campaigns
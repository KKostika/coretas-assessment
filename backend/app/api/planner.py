from fastapi import APIRouter

from app.schemas.planner import (
    CampaignRequest,
)
from app.services.planner_services import (
    generate_plan,
)

router = APIRouter()


@router.post("/planner/preview")
def planner_preview(
    request: CampaignRequest
):
    return generate_plan(request)

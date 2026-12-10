from pydantic import BaseModel, Field


class CampaignRequest(BaseModel):
    objective: str
    daily_budget: float = Field(gt=0)

    product_categories: list[str]

    country: str = "GR"


class Creative(BaseModel):
    headlines: list[str]
    descriptions: list[str]
    primary_text: str


class CampaignPlan(BaseModel):
    objective: str

    daily_budget: float

    geo: list[str]

    product_categories: list[str]

    budget_split: dict[str, float]

    creative: Creative

    keywords: list[str]
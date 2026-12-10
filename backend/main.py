from fastapi import FastAPI
from dotenv import load_dotenv

from fastapi.middleware.cors import CORSMiddleware

from app.api.campaigns import router as campaign_router
from app.api.insights import router as insights_router
from app.api.planner import router as planner_router
from app.api.create_campaigns import router as create_campaigns_router

load_dotenv()

app = FastAPI(
    title="Coretas Assessment API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(campaign_router)
app.include_router(insights_router)
app.include_router(planner_router)
app.include_router(create_campaigns_router)


@app.get("/")
def root():
    return {
        "message": "Coretas Assessment API is running"
    }
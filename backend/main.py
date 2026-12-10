from fastapi import FastAPI

from app.api.campaigns import router as campaign_router


app = FastAPI(
    title="Coretas Assessment API"
)

app.include_router(campaign_router)


@app.get("/")
def root():
    return {
        "message": "Coretas Assessment API is running"
    }
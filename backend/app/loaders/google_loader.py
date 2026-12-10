import json
from pathlib import Path


def load_google_ads(filepath: str):
    with open(filepath, "r", encoding="utf-8") as f:
        data = json.load(f)
        return data["results"]
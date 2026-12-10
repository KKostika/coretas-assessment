import csv


def load_meta_ads(filepath: str):
    rows = []

    with open(filepath, "r", encoding="utf-8") as f:

        reader = csv.DictReader(f)

        for row in reader:

            if not row.get("objective"):
                print("Skipping summary row")
                continue

            rows.append(row)

    return rows
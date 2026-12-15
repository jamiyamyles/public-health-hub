"""
Pull a dataset from data.cdc.gov (Socrata SODA API) into PostgreSQL.

Setup:
    pip install requests pandas sqlalchemy psycopg2-binary

Environment variables (set these on the Linux box, never hardcode them):
    CDC_DATASET_ID   e.g. the 9-character id in the dataset URL (xxxx-xxxx)
    CDC_APP_TOKEN    optional, free from data.cdc.gov, raises rate limits
    DATABASE_URL     e.g. postgresql+psycopg2://user:password@localhost:5432/healthdb

Run:
    python cdc_ingest.py
Schedule with cron on Linux, e.g. daily at 6am:
    0 6 * * * /usr/bin/python3 /opt/dashboard/cdc_ingest.py >> /var/log/cdc_ingest.log 2>&1
"""

import os
import sys

import pandas as pd
import requests
from sqlalchemy import create_engine

DATASET_ID = os.environ["CDC_DATASET_ID"]
APP_TOKEN = os.environ.get("CDC_APP_TOKEN")
DATABASE_URL = os.environ["DATABASE_URL"]

BASE_URL = f"https://data.cdc.gov/resource/{DATASET_ID}.json"
PAGE_SIZE = 50000  # SODA returns at most 50,000 rows per request


def fetch_all():
    """Page through the dataset and return every row as a list of dicts."""
    headers = {"X-App-Token": APP_TOKEN} if APP_TOKEN else {}
    rows, offset = [], 0
    while True:
        params = {"$limit": PAGE_SIZE, "$offset": offset, "$order": ":id"}
        resp = requests.get(BASE_URL, headers=headers, params=params, timeout=60)
        resp.raise_for_status()
        batch = resp.json()
        if not batch:
            break
        rows.extend(batch)
        offset += PAGE_SIZE
        print(f"Fetched {len(rows)} rows so far")
    return rows


def clean(df):
    """Basic cleanup: tidy column names, parse dates and numbers where possible."""
    df.columns = [c.strip().lower().replace(" ", "_") for c in df.columns]
    for col in df.columns:
        if "date" in col:
            df[col] = pd.to_datetime(df[col], errors="coerce")
        else:
            converted = pd.to_numeric(df[col], errors="coerce")
            # Only convert if most values are actually numeric
            if converted.notna().mean() > 0.9:
                df[col] = converted
    return df


def main():
    rows = fetch_all()
    if not rows:
        print("No rows returned; check CDC_DATASET_ID.")
        sys.exit(1)

    df = clean(pd.DataFrame(rows))
    engine = create_engine(DATABASE_URL)

    # Replace the table each run so the dashboard always reflects the latest pull.
    df.to_sql("cdc_data", engine, if_exists="replace", index=False)

    print(f"Loaded {len(df)} rows into cdc_data")


if __name__ == "__main__":
    main()

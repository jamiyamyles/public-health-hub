# Public Health Intelligence Hub

A public health dashboard and community resource focused on the **Twin Cities metro area (Minnesota)**. The Hub pulls **public, aggregate** infectious disease data from the CDC and Minnesota sources, organizes it by county, stores it in SQL, and presents it in Power BI alongside plain-language illness information and practical community action tips. The project starts local to keep scope focused and may expand to more of Minnesota later.

> **Status:** early prototype (six-week MVP). Not a medical tool. See [Disclaimer](#disclaimer).

## What the Hub should help someone answer

1. **What's happening?** Which infectious illnesses are circulating, and where?
2. **What does it mean?** How should families and communities understand the information?
3. **What can we do about it?** What actions can households and community organizations take?

## Geographic scope

- **Starting focus:** the seven-county Twin Cities metro (Anoka, Carver, Dakota, Hennepin, Ramsey, Scott, Washington).
- **Organized by county, not city.** Public health data is generally reported by county, region, or wastewater treatment plant; city-level data is rarely published.
- Source data does not always use county boundaries. MDH respiratory data is reported by MDH region, and wastewater data is reported by treatment plant. The `counties` lookup table (`sql/02_counties.sql`) maps these to counties and is the basis for filtering in Power BI. Its region and plant mappings must be verified against the sources before use.
- Small counts may be suppressed by data providers. The Hub should show trends, not individual outbreaks.

## Planned sections

| Section                                                                            | MVP priority  | Owner          |
| ---------------------------------------------------------------------------------- | ------------- | -------------- |
| Public Health Snapshot (current activity, trends, last updated)                    | Essential     | Data / UI      |
| Disease Statistics & Trends (COVID-19, influenza, RSV, norovirus, others)          | Essential     | Data / UI      |
| Illness Information Center (what it is, spread, symptoms, risk, when to seek care) | Essential     | Content        |
| Community Actions & Planning (three action tips, prevention resources)             | Essential     | Content / UI   |
| Family & Household Preparedness                                                    | Basic version | Content        |
| Sources, Research & Updates (reporting periods, retrieval dates, limitations)      | Essential     | Content / Data |

Not every illness has the same data availability or geographic detail. Where state-level data is missing, the Hub should say so rather than imply coverage.

## Architecture

```
CDC open data (data.cdc.gov)     MDH CSV downloads / wastewater data
            \                      /
             v                    v
     ├── frontend/         # Website pages, styles, and scripts
     ingestion/ scripts  (Python, scheduled with cron on Linux)
                    |
                    v
           PostgreSQL database
                    |
                    v
        Power BI (read-only account)
                    |
                    v
   Hub pages: charts + illness info + community action tips
```

## Tech stack

- **Data ingestion:** Python (`requests`, `pandas`, `SQLAlchemy`)
- **Database:** PostgreSQL
- **Dashboard:** Power BI
- **Environment:** Linux server or VM
- **Scheduling:** cron

## Repository structure

```
.
├── ingestion/        # Data pull scripts (CDC now, MDH later)
│   └── cdc_ingest.py
├── sql/              # Database setup (roles, schemas, views)
│   ├── 01_roles.sql
│   └── 02_counties.sql   # county lookup (metro counties, regions, plants)
├── content/          # Illness info, action tips, sources (written copy)
├── powerbi/          # Power BI files and screenshots
├── docs/             # Setup notes, security notes, data dictionary
├── requirements.txt
├── .env.example
└── README.md
```

## Getting started

### 1. Prerequisites

- Python 3.10+
- PostgreSQL with an empty database (for example `healthdb`)
- A dataset ID from [data.cdc.gov](https://data.cdc.gov): open a dataset, choose **Export / API**, and copy the 9-character ID (format `xxxx-xxxx`) from the endpoint URL
- Optional: a free data.cdc.gov app token to avoid rate limits

### 2. Install

```bash
git clone <your-repo-url>
cd public-health-intelligence-hub
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 3. Set up the database

Edit the passwords in `sql/01_roles.sql`, then run it as a database admin:

```bash
psql -d healthdb -f sql/01_roles.sql
```

This creates `hub_ingest` (used by the script) and `powerbi_reader` (read-only, used by Power BI).

Then create the county lookup table:

```bash
psql -d healthdb -f sql/02_counties.sql
```

### 4. Configure environment variables

```bash
cp .env.example .env
# edit .env with your dataset ID and database URL
set -a; source .env; set +a
```

Never commit `.env`. It is listed in `.gitignore`.

### 5. Run the ingestion script

```bash
python ingestion/cdc_ingest.py
```

The script pages through the dataset, cleans column names and types, and writes the result to a `cdc_data` table. The table is **replaced on every run** so the dashboard always reflects the latest pull.

### 6. Schedule it (Linux)

Example cron entry, daily at 6:00 AM:

```
0 6 * * * cd /opt/public-health-intelligence-hub && set -a && . ./.env && set +a && /opt/public-health-intelligence-hub/venv/bin/python ingestion/cdc_ingest.py >> /var/log/cdc_ingest.log 2>&1
```

### 7. Connect Power BI

1. In Power BI Desktop (Windows): **Get Data → PostgreSQL database**.
2. Connect with the `powerbi_reader` account.
3. Load the `cdc_data` table and build visuals from it.
4. Save the report in `powerbi/`.

If the database is hosted in the cloud, work with the security owner on how Power BI Service will reach it (for example through a gateway) rather than opening the database broadly.

## Data sources

| Source                                                           | Status      | Notes                                                                                                                                                           |
| ---------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CDC open data (data.cdc.gov) via Socrata API                     | In progress | National and state context; dataset(s) to be chosen per illness. Check whether CDC's National Wastewater Surveillance System data includes the Minnesota sites. |
| MDH Infectious Respiratory Illness: syndromic surveillance (CSV) | Planned     | Weekly CSV downloads, statewide and by MDH region; hospital emergency department and inpatient visits                                                           |
| MDH / University of Minnesota wastewater dashboard               | Planned     | Plant-level data (including the Metro Plant in Saint Paul) for COVID-19, influenza, and RSV; aggregate datasets downloadable from the dashboard                 |
| MDH setting-specific outbreak data (schools, long-term care)     | To verify   | Check whether it is current and whether it can be broken out for the metro                                                                                      |
| MDH foodborne / gastroenteritis outbreak statistics              | To verify   | Summaries are available by request, not as a live feed                                                                                                          |

MDH sources are file downloads rather than an API, so their ingestion scripts download and load CSV files.

Record each dataset you use in `docs/data-sources.md` with its name, URL, update frequency, reporting period, and known limitations.

## Security

- Only public, aggregate data is used. **Do not load patient records or personal health information.**
- Keep API keys and passwords in environment variables or a secrets manager, never in code.
- Power BI connects with a read-only database user.
- Encrypt connections to the database and restrict who can reach it.
- Review the repository for accidentally committed secrets before making it public.

## Team

| Role                                  | Responsibility                                                    |
| ------------------------------------- | ----------------------------------------------------------------- |
| Front end design and data integration | Ingestion scripts, SQL tables, Power BI dashboard, page layout    |
| Research and content                  | Illness information, community action tips, sources               |
| Infrastructure                        | Linux environment, hosting, scheduling, monitoring                |
| Security                              | Credentials, access control, database protection, security review |

## Roadmap

- [ ] Confirm the Twin Cities metro definition (seven counties) with the team
- [ ] Verify the county-to-MDH-region and county-to-wastewater-plant mappings in `sql/02_counties.sql`
- [ ] Choose CDC datasets for COVID-19, influenza, RSV, and norovirus
- [ ] Add ingestion script for MDH syndromic surveillance CSVs
- [ ] Add ingestion for wastewater data (MDH/UMN dashboard downloads or CDC NWSS)
- [ ] Build reporting tables or views for each illness
- [ ] Build the Public Health Snapshot page in Power BI
- [ ] Build trend visuals per illness
- [ ] Add illness information pages and three action tips per illness
- [ ] Add Sources & Updates page (reporting periods, retrieval dates, limitations)
- [ ] Household preparedness section (basic version)
- [ ] Security review and documentation
- [ ] Decide whether to add community-organization actions beyond household actions

## Disclaimer

This project is for general education and information only. It is not medical advice, does not diagnose or treat any condition, and is not a substitute for guidance from a healthcare provider or public health authority. Data may be delayed, incomplete, or revised by its source. Always check the original source for official figures.

## License

Add a license before making the repository public (for example MIT).

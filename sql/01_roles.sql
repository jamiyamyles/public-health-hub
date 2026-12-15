-- Run once as a database admin. Replace the passwords before running.
-- hub_ingest : used by the ingestion script (can create/replace tables)
-- powerbi_reader : read-only account used by Power BI

CREATE ROLE hub_ingest LOGIN PASSWORD 'CHANGE_ME';
CREATE ROLE powerbi_reader LOGIN PASSWORD 'CHANGE_ME';

GRANT CONNECT ON DATABASE healthdb TO hub_ingest, powerbi_reader;
GRANT USAGE, CREATE ON SCHEMA public TO hub_ingest;
GRANT USAGE ON SCHEMA public TO powerbi_reader;

-- The ingestion script replaces tables on each run, which drops table-level
-- grants. Default privileges make every table created by hub_ingest
-- automatically readable by powerbi_reader.
ALTER DEFAULT PRIVILEGES FOR ROLE hub_ingest IN SCHEMA public
    GRANT SELECT ON TABLES TO powerbi_reader;

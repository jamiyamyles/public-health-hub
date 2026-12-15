-- County lookup table for the Twin Cities metro focus.
-- Run as a database admin after 01_roles.sql.
--
-- mdh_region and wastewater_plant are intentionally NULL: fill them in only
-- after verifying against the MDH regional data files and the MDH/UMN
-- wastewater dashboard. Some counties may be served by more than one plant,
-- and some plants serve several counties; if so, split this into a separate
-- county_plant mapping table.

CREATE TABLE IF NOT EXISTS counties (
    county_fips             TEXT PRIMARY KEY,
    county_name             TEXT NOT NULL,
    in_seven_county_metro   BOOLEAN NOT NULL DEFAULT TRUE,
    mdh_region              TEXT,
    wastewater_plant        TEXT
);

INSERT INTO counties (county_fips, county_name) VALUES
    ('27003', 'Anoka'),
    ('27019', 'Carver'),
    ('27037', 'Dakota'),
    ('27053', 'Hennepin'),
    ('27123', 'Ramsey'),
    ('27139', 'Scott'),
    ('27163', 'Washington')
ON CONFLICT (county_fips) DO NOTHING;

GRANT SELECT ON counties TO powerbi_reader;

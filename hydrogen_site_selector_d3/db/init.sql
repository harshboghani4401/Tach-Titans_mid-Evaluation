CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS assets (
    id SERIAL PRIMARY KEY,
    name TEXT,
    type TEXT,
    geom GEOGRAPHY(Point, 4326)
);

INSERT INTO assets (name, type, geom) VALUES
('Hydrogen Plant A', 'plant', ST_GeogFromText('SRID=4326;POINT(77.5946 12.9716)')),
('Hydrogen Plant B', 'plant', ST_GeogFromText('SRID=4326;POINT(72.8777 19.0760)')),
('Storage Hub X', 'storage', ST_GeogFromText('SRID=4326;POINT(78.4867 17.3850)')),
('Pipeline P1', 'pipeline', ST_GeogFromText('SRID=4326;POINT(80.2707 13.0827)')),
('Distribution Hub Y', 'hub', ST_GeogFromText('SRID=4326;POINT(88.3639 22.5726)'));

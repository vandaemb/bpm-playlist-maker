#!/usr/bin/env python3
"""Filtert de Embeat-parquetbestanden tot een klein CSV-bestand voor BPM Playlist.

Gebruik (in de map met de .parquet-bestanden):
    pip3 install duckdb
    python3 embeat-extract.py [minimum_populariteit_0_tot_100] [maximum_aantal]
Standaard: populariteit >= 35, maximaal 500000 nummers.
Schrijft embeat-subset.csv en toont het aantal nummers per jaar.
"""
import glob, sys
import duckdb

min_pop = float(sys.argv[1]) / 100 if len(sys.argv) > 1 else 0.35
cap = int(sys.argv[2]) if len(sys.argv) > 2 else 500000
files = sorted(glob.glob("*.parquet"))
if not files:
    sys.exit("Geen .parquet-bestanden gevonden in deze map.")
print("Bestanden:", files)

src = "read_parquet([" + ",".join("'" + f + "'" for f in files) + "])"
where = f"""popularity >= {min_pop} AND tempo >= 40 AND tempo < 220 AND release_year >= 1950
            AND length(track_id) = 22 AND track_name <> '' AND artist_name <> '' AND artist_genres <> ''"""
con = duckdb.connect()
print("Aantal per jaar (na filter):")
for y, n in con.execute(f"SELECT release_year, count(*) FROM {src} WHERE {where} GROUP BY 1 ORDER BY 1 DESC LIMIT 12").fetchall():
    print(" ", y, n)
con.execute(f"""COPY (SELECT track_id, track_name AS name, artist_name AS artists, tempo, release_year AS year,
                  round(popularity*100)::INT AS popularity, artist_genres AS genres
                  FROM {src} WHERE {where} ORDER BY popularity DESC LIMIT {cap})
                TO 'embeat-subset.csv' (HEADER, DELIMITER ',')""")
print("Klaar: embeat-subset.csv")

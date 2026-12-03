#!/usr/bin/env python3
"""Voegt nummers uit een Embeat-uittreksel toe aan de bestaande BPM-bestanden in public/data/.

Gebruik:  python3 tools/add-embeat.py pad/naar/embeat-subset.csv
Het CSV-bestand komt van embeat-extract.py (kolommen: track_id,name,artists,tempo,year,popularity,genres).
Bron: Embeat 45M Spotify Tracks, GD Studio (CC BY-NC 4.0, gebruik met toestemming van de maker): https://github.com/gdstudio-org/Embeat
Nummers die al in de data zitten (zelfde Spotify-id, of zelfde titel + artiest) worden overgeslagen.
"""
import glob, json, os, re, sys, unicodedata
import pandas as pd

if len(sys.argv) != 2:
    sys.exit(__doc__)
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "data")


def norm(s):
    s = unicodedata.normalize("NFD", str(s)).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"\(.*?\)|\[.*?\]", " ", s)
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


names = json.load(open(os.path.join(D, "genres.json"), encoding="utf-8"))
index = {t: i for i, t in enumerate(names)}
counts = {t: 0 for t in names}
rows = []
for f in glob.glob(os.path.join(D, "bpm-*.json")):
    rows += json.load(open(f, encoding="utf-8"))
for r in rows:
    for g in r[6]:
        counts[names[g]] += 1
base = len(rows)
seen_ids = {r[0] for r in rows}
seen_keys = {norm(r[1]) + "|" + norm(r[2]) for r in rows}

df = pd.read_csv(sys.argv[1], keep_default_na=False)
added = 0
for r in df.itertuples():
    key = norm(r.name) + "|" + norm(r.artists)
    if r.track_id in seen_ids or key in seen_keys or key == "|":
        continue
    tags = [t.strip() for t in str(r.genres).split(", ") if t.strip()]
    if not tags:
        continue
    seen_ids.add(r.track_id)
    seen_keys.add(key)
    for t in tags:
        if t not in index:
            index[t] = len(names)
            names.append(t)
            counts[t] = 0
        counts[t] += 1
    rows.append([r.track_id, str(r.name).strip(), str(r.artists).strip(), float(r.tempo), int(r.year), int(r.popularity), sorted(index[t] for t in tags)])
    added += 1

# genres opnieuw sorteren op frequentie (de indexen in de rijen worden mee omgezet)
order = sorted(range(len(names)), key=lambda i: -counts[names[i]])
remap = {old: new for new, old in enumerate(order)}
names = [names[i] for i in order]
buckets = {}
for r in rows:
    r[6] = sorted(remap[g] for g in r[6])
    buckets.setdefault(int(r[3] // 10) * 10, []).append(r)
for f in glob.glob(os.path.join(D, "bpm-*.json")):
    os.remove(f)
for b, items in sorted(buckets.items()):
    items.sort(key=lambda x: -x[5])
    json.dump(items, open(os.path.join(D, f"bpm-{b}.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
json.dump(names, open(os.path.join(D, "genres.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
json.dump({
    "tracks": len(rows), "genres": len(names), "top_genres": names[:60],
    "source": "Almost a million Spotify tracks (Zenodo, CC BY 4.0) + Spotify Tracks Dataset (maharshipandya, BSD) + Embeat 45M Spotify Tracks (GD Studio, CC BY-NC 4.0, met toestemming)",
    "source_url": "https://zenodo.org/records/11453410",
}, open(os.path.join(D, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(base, "bestaand,", added, "toegevoegd,", len(rows), "totaal,", len(names), "genres")

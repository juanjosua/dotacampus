"""OpenDota constants used by fetch.py/build.py, downloaded once into scripts/opendota/cache/ (gitignored)."""
import json, os, urllib.request
CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "cache")
NAMES = {"items": "items", "abilities": "abilities", "ability_ids": "ability_ids", "hero_abilities": "hero_abilities", "heroes_od": "heroes"}

def load(name):
    os.makedirs(CACHE, exist_ok=True)
    p = os.path.join(CACHE, name + ".json")
    if not os.path.exists(p):
        req = urllib.request.Request(f"https://api.opendota.com/api/constants/{NAMES[name]}", headers={"User-Agent": "dotacampus-build-sync"})
        data = urllib.request.urlopen(req, timeout=60).read()
        assert not data.startswith(b'{"error"'), data[:200]
        open(p, "wb").write(data)
    return json.load(open(p, encoding="utf8"))


def pos_of(r):
    """Position 1-5 from a pro row: the team's three richest are cores by lane, the rest supports."""
    if r["nw_rank"] <= 3:
        return {1: 1, 2: 2, 3: 3}.get(r["lane_role"])
    return {3: 4, 1: 5}.get(r["lane_role"], 4 if r["nw_rank"] == 4 else 5)

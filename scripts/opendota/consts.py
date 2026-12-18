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

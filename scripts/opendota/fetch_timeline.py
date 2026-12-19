"""Pull per-minute gold/xp/last hits and laning positions of patch pro rows into cache/tl_<npc>.json,
a few heroes per explorer query (lane_pos makes rows big).
Usage: python scripts/opendota/fetch_timeline.py <patch> npc..."""
import json, os, sys, time, urllib.parse, urllib.request
from consts import CACHE, load
ID = {v["name"].replace("npc_dota_hero_", ""): v["id"] for v in load("heroes_od").values()}
SQL = """SELECT * FROM (SELECT pm.player_slot, pm.hero_id, pm.lane_role, pm.gold_t, pm.xp_t, pm.lh_t, pm.lane_pos,
 rank() OVER (PARTITION BY pm.match_id, pm.player_slot < 128 ORDER BY pm.net_worth DESC) nw_rank,
 (pm.player_slot < 128) = m.radiant_win win
 FROM player_matches pm JOIN matches m USING(match_id) JOIN match_patch mp USING(match_id) WHERE mp.patch='{patch}') x WHERE hero_id IN ({ids})"""
patch, *npcs = sys.argv[1:]
todo = [n for n in npcs if not os.path.exists(os.path.join(CACHE, f"tl_{n}.json"))]
for i in range(0, len(todo), 8):
    chunk = todo[i:i + 8]
    url = "https://api.opendota.com/api/explorer?" + urllib.parse.urlencode({"sql": SQL.format(patch=patch, ids=",".join(str(ID[n]) for n in chunk))})
    for attempt in range(4):
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "dotacampus-build-sync"}), timeout=180))
            if d.get("err"): raise RuntimeError(d["err"])
            break
        except Exception as e:
            print("retry", e, flush=True); time.sleep(70)
    else:
        sys.exit("explorer kept failing")
    for npc in chunk:
        mine = [r for r in d["rows"] if r["hero_id"] == ID[npc]]
        json.dump(mine, open(os.path.join(CACHE, f"tl_{npc}.json"), "w"))
        print(npc, len(mine), flush=True)
    time.sleep(15)

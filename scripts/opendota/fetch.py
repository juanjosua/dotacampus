"""Pull every patch-7.42 pro player row for the given heroes from the OpenDota explorer into cache/pro_<npc>.json.
Usage: python scripts/opendota/fetch.py npc..."""
import json, os, sys, time, urllib.parse, urllib.request
from consts import CACHE, load
heroes = load("heroes_od")
ID = {v["name"].replace("npc_dota_hero_", ""): v["id"] for v in heroes.values()}
SQL = """SELECT * FROM (SELECT pm.match_id, pm.player_slot, pm.hero_id, pm.lane_role, pm.is_roaming, pm.purchase_log, pm.ability_upgrades_arr,
 rank() OVER (PARTITION BY pm.match_id, pm.player_slot < 128 ORDER BY pm.net_worth DESC) nw_rank,
 (pm.player_slot < 128) = m.radiant_win win
 FROM player_matches pm JOIN matches m USING(match_id) JOIN match_patch mp USING(match_id) WHERE mp.patch='7.42') x WHERE hero_id IN ({id})"""
# one query for all heroes: the explorer allows only a few calls a minute
if True:
    url = "https://api.opendota.com/api/explorer?" + urllib.parse.urlencode({"sql": SQL.format(id=",".join(str(ID[n]) for n in sys.argv[1:]))})
    for attempt in range(3):
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "dotacampus-build-sync"}), timeout=120))
            break
        except Exception as e:
            print("retry", e); time.sleep(70)
    else:
        sys.exit("explorer kept failing")
    rows = d.get("rows", [])
    for npc in sys.argv[1:]:
        mine = [r for r in rows if r["hero_id"] == ID[npc]]
        json.dump(mine, open(os.path.join(CACHE, f"pro_{npc}.json"), "w"))
        print(npc, len(mine))

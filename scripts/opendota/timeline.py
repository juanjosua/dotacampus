"""cache/tl_<npc>.json (from fetch_timeline.py) -> src/data/timeline.json: for each hero and position, median gold earned,
level and last hits at 10/20/30/40 min (all games, won games, lost games) and where the hero stood in the laning stage.
Usage: python scripts/opendota/timeline.py <project dir> <patch> npc..."""
import json, os, sys
from collections import Counter, defaultdict
from statistics import median
from consts import CACHE, pos_of

proj, patch, *npcs = sys.argv[1:]
MARKS = (10, 20, 30, 40)
# total xp needed for each level (patch 7.3x table; later levels rarely matter for these marks)
XP = [0, 240, 640, 1160, 1760, 2440, 3200, 4000, 4900, 5900, 7000, 8200, 9500, 10900, 12400, 14000, 15700, 17500, 19400, 21400,
      23600, 26000, 28600, 31400, 34400, 37600, 41000, 44600, 48400, 52400]
level = lambda xp: sum(1 for x in XP if xp >= x)

# OpenDota lane_pos cells (y up) -> our map frame (0..100 x 0..94.55, y down). Fitted on the 7.42 render: both fountains
# and the Radiant mid tower land where src/lib/map.ts has them.
def frame(cx, cy, radiant):
    x, y = (cx - 61.0) * 0.719, (198.4 - cy) * 0.70
    # Dire games are turned around the map centre (the point the Radiant camps were mirrored through) to read from Radiant's side
    return (x, y) if radiant else (96.3 - x, 100.3 - y)

def at(rows, m):
    rows = [r for r in rows if r["gold_t"] and len(r["gold_t"]) > m]
    if len(rows) < 5: return None
    return [round(median(r["gold_t"][m] for r in rows), -1), round(median(level(r["xp_t"][m]) for r in rows)),
            round(median(r["lh_t"][m] for r in rows)), len(rows)]

def summary(rows):
    out = {"matches": len(rows), "patch": patch, "at": {}}
    for m in MARKS:
        a = at(rows, m)
        if a: out["at"][m] = {"all": a, "won": at([r for r in rows if r["win"]], m), "lost": at([r for r in rows if not r["win"]], m)}
    heat = Counter()
    for r in rows:
        for cx, ys in (r["lane_pos"] or {}).items():
            for cy, n in ys.items():
                x, y = frame(int(cx), int(cy), r["player_slot"] < 128)
                heat[(round(x), round(y))] += n
    top = max(heat.values(), default=0)
    # keep cells with at least 4% of the busiest one, as [x, y, weight 1-100]
    out["heat"] = [[x, y, round(100 * n / top)] for (x, y), n in heat.items() if n >= 0.04 * top]
    return out

path = os.path.join(proj, "src/data/timeline.json")
data = json.load(open(path, encoding="utf8")) if os.path.exists(path) else {}
for npc in npcs:
    rows = json.load(open(os.path.join(CACHE, f"tl_{npc}.json")))
    by = defaultdict(list)
    for r in rows:
        p = pos_of(r)
        if p: by[p].append(r)
    got = {str(p): summary(rs) for p, rs in by.items() if len(rs) >= 8}
    if got: data[npc] = got
    print(npc, {p: v["matches"] for p, v in got.items()})
json.dump(data, open(path, "w", encoding="utf8"), separators=(",", ":"), sort_keys=True)

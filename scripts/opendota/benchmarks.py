"""Pro benchmarks for the replay coach: per-minute gold/XP/last hits percentiles per hero and role,
plus core item timings from builds.json. Reads the cache/tl_<npc>.json rows of fetch_timeline.py.
Usage: python scripts/opendota/benchmarks.py <repo root> <patch>
Writes public/replay/benchmarks.json (served next to the viewer)."""
import glob, json, os, sys
from statistics import quantiles

root, patch = sys.argv[1:3]
MIN_GAMES, MAX_MIN = 5, 60
here = os.path.dirname(os.path.abspath(__file__))


def role(row):
    # Net worth rank inside the team stands in for position: top 3 farm as cores
    return "core" if row["nw_rank"] <= 3 else "support"


def curves(rows):
    """{gold|xp|lh: [[p25, p50, p75] per minute]} while at least MIN_GAMES games lasted that long."""
    out = {}
    for key in ("gold_t", "xp_t", "lh_t"):
        series = []
        for m in range(MAX_MIN + 1):
            vals = [r[key][m] for r in rows if r.get(key) and len(r[key]) > m]
            if len(vals) < MIN_GAMES:
                break
            q = quantiles(vals, n=4, method="inclusive")
            series.append([round(q[0]), round(q[1]), round(q[2])])
        out[key[:-2]] = series
    return out


heroes, pooled = {}, {"core": [], "support": []}
for f in sorted(glob.glob(os.path.join(here, "cache", "tl_*.json"))):
    npc = os.path.basename(f)[3:-5]
    rows = json.load(open(f))
    by_role = {"core": [], "support": []}
    for r in rows:
        by_role[role(r)].append(r)
        pooled[role(r)].append(r)
    entry = {}
    for name, rs in by_role.items():
        if len(rs) >= MIN_GAMES:
            entry[name] = {"n": len(rs), "wins": sum(1 for r in rs if r["win"]), **curves(rs)}
    if entry:
        heroes[npc] = entry

builds = json.load(open(os.path.join(root, "src", "data", "builds.json"), encoding="utf8"))
items = {}
for npc, by_pos in builds.items():
    items[npc] = {
        pos: [[i["key"], i["min"]] for i in b.get("core", []) + b.get("later", []) if i.get("min") is not None]
        for pos, b in by_pos.items()
    }

out = {
    "patch": patch,
    "heroes": heroes,
    "roles": {name: {"n": len(rs), **curves(rs)} for name, rs in pooled.items()},
    "items": items,
}
path = os.path.join(root, "public", "replay", "benchmarks.json")
if os.path.exists(path):  # keep the trained models (winmodel.py, itemmodel.py, riskmodel.py)
    old = json.load(open(path))
    out.update({k: old[k] for k in ("win", "items_model", "risk") if k in old})
json.dump(out, open(path, "w"), separators=(",", ":"))
print("heroes", len(heroes), "item heroes", len(items), "bytes", os.path.getsize(path))

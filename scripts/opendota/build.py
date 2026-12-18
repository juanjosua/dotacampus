"""od/<npc>.json (patch pro player rows from fetch.py) -> builds merged into src/data/builds.json.
Usage: python scripts/opendota/build.py <project dir> <patch> npc...   (keeps existing D2PT builds unless --replace)"""
import json, os, sys
from consts import CACHE, load
from collections import Counter, defaultdict
from statistics import median
proj, patch, *npcs = sys.argv[1:]
npcs = [n for n in npcs if not n.startswith("--")]
items = load("items")
abil = load("abilities")
AID = load("ability_ids")
HA = load("hero_abilities")
CONSUMABLE = {"tango", "flask", "clarity", "ward_observer", "ward_sentry", "ward_dispenser", "tpscroll", "smoke_of_deceit", "dust",
              "enchanted_mango", "faerie_fire", "blood_grenade", "tome_of_knowledge", "cheese", "aegis", "refresher_shard", "famango",
              "great_famango", "greater_famango", "royal_jelly", "aghanims_shard_roshan", "ultimate_scepter_roshan", "bottle", "magic_stick"}
BOOTS = {"boots", "power_treads", "phase_boots", "arcane_boots", "tranquil_boots", "boots_of_bearing", "guardian_greaves", "travel_boots",
         "travel_boots_2", "spider_legs", "pavise", "magic_wand"}
def name(k): return items.get(k, {}).get("dname") or k.replace("_", " ").title()
def major(k):
    it = items.get(k, {})
    return k not in CONSUMABLE and not k.startswith("recipe") and (k in BOOTS or (it.get("cost") or 0) >= 1000 and it.get("components") or (it.get("cost") or 0) >= 2000)
def comps(k): return set(items.get(k, {}).get("components") or [])

def pos_of(r):
    if r["nw_rank"] <= 3:
        return {1: 1, 2: 2, 3: 3}.get(r["lane_role"])
    return {3: 4, 1: 5}.get(r["lane_role"], 4 if r["nw_rank"] == 4 else 5)

def build(rows, npc):
    n = len(rows)
    # starting items: anything bought before the horn by at least 40% of games, at its usual count
    start = []
    per = [Counter(p["key"] for p in r["purchase_log"] or [] if p["time"] <= 0) for r in rows]
    tot = Counter(k for c in per for k in c)
    for k, c in tot.most_common():
        if c / n >= 0.4:
            start += [{"key": k, "name": name(k)}] * max(1, round(median(x[k] for x in per if k in x)))
    # completed items: first purchase time per game, minus items later built into something else
    first = []
    for r in rows:
        log = [p for p in r["purchase_log"] or [] if p["time"] > 0 and major(p["key"])]
        seen = {}
        for p in log: seen.setdefault(p["key"], p["time"])
        later = set().union(*(comps(k) for k in seen)) if seen else set()
        first.append({k: t for k, t in seen.items() if k not in later})
    cnt = Counter(k for f in first for k in f)
    stats = {k: (c / n, median(f[k] for f in first if k in f)) for k, c in cnt.items()}
    core = sorted([k for k, (fr, _) in stats.items() if fr >= 0.4], key=lambda k: stats[k][1])[:6]
    later = sorted([k for k, (fr, _) in stats.items() if 0.12 <= fr < 0.4 and k not in core], key=lambda k: stats[k][1])[:8]
    timed = lambda k: {"key": k, "name": name(k), "min": round(stats[k][1] / 60)}
    # skills: walk levels 1-10, at each level the most common pick among games that followed the chosen path so far
    seqs = [[AID.get(str(a), "") for a in (r["ability_upgrades_arr"] or [])] for r in rows]
    seqs = [[a for a in s if not a.startswith("special_bonus")] for s in seqs]
    path = []
    for lvl in range(10):
        pool = [s for s in seqs if len(s) > lvl and s[:lvl] == path] or [s for s in seqs if len(s) > lvl]
        if not pool: break
        path.append(Counter(s[lvl] for s in pool).most_common(1)[0][0])
    skills = [{"key": k, "name": abil.get(k, {}).get("dname") or k} for k in path if k]
    # talents: per tier the side picked more often
    tal = HA.get("npc_dota_hero_" + npc, {}).get("talents", [])
    picks = Counter(AID.get(str(a)) for r in rows for a in (r["ability_upgrades_arr"] or []))
    talents = []
    for tier, lvl in ((4, 25), (3, 20), (2, 15), (1, 10)):
        opts = [t["name"] for t in tal if t["level"] == tier]
        if not opts: continue
        best = max(opts, key=lambda t: picks[t])
        dn = abil.get(best, {}).get("dname") or ""
        if picks[best] and dn and "{" not in dn: talents.append([lvl, dn])
    return {"pos": 0, "matches": n, "patch": patch, "source": "pro", "start": start[:9], "skills": skills,
            "core": [timed(k) for k in core], "later": [timed(k) for k in later], "talents": talents, "best": [], "worst": []}

path = os.path.join(proj, "src/data/builds.json")
out = json.load(open(path, encoding="utf8"))
for npc in npcs:
    rows = json.load(open(os.path.join(CACHE, f"pro_{npc}.json")))
    by = defaultdict(list)
    for r in rows:
        p = pos_of(r)
        if p: by[p].append(r)
    roles = {}
    for p, rs in by.items():
        if len(rs) >= 8:
            b = build(rs, npc); b["pos"] = p; roles[str(p)] = b
    if roles and (npc not in out or "--replace" in sys.argv):
        out[npc] = roles
    print(npc, {p: len(rs) for p, rs in sorted(by.items())}, "->", sorted(roles))
json.dump(out, open(path, "w", encoding="utf8"), indent=0, ensure_ascii=False)

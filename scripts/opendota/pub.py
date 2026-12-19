"""Public-game item builds for heroes with too few pro games, from OpenDota's /heroes/{id}/itemPopularity.
Usage: python scripts/opendota/pub.py <project dir> <patch> npc...   (never replaces an existing build)
The endpoint gives item counts per game stage (start, early, mid, late) and no timings or skills,
so these builds have items only (source "pub")."""
import json, os, re, sys, time, urllib.request
from consts import load
proj, patch, *npcs = sys.argv[1:]
items = load("items")
BYID = {str(v["id"]): k for k, v in items.items()}
heroes = load("heroes_od")
HID = {v["name"].replace("npc_dota_hero_", ""): v["id"] for v in heroes.values()}
SKIP = {"tango", "flask", "clarity", "ward_observer", "ward_sentry", "ward_dispenser", "tpscroll", "smoke_of_deceit", "dust",
        "enchanted_mango", "faerie_fire", "blood_grenade", "tome_of_knowledge", "cheese", "aegis", "refresher_shard",
        "aghanims_shard_roshan", "ultimate_scepter_roshan", "magic_stick", "boots", "bottle"}
def name(k): return items.get(k, {}).get("dname") or k.replace("_", " ").title()
def major(k):
    it = items.get(k, {})
    if k in SKIP or k.startswith("recipe"): return False
    return (it.get("cost") or 0) >= 2000 or bool(it.get("components")) and (it.get("cost") or 0) >= 900
def comps(k): return set(items.get(k, {}).get("components") or [])

BOOTS = {"power_treads", "phase_boots", "arcane_boots", "tranquil_boots", "boots_of_bearing", "guardian_greaves", "travel_boots",
         "travel_boots_2", "pavise"}
def pick(stage, n, taken, total):
    ranked = [BYID.get(i) for i, _ in sorted(stage.items(), key=lambda x: -x[1])]
    out = []
    for k in ranked:
        if not k or not major(k) or k in taken or any(k in comps(t) for t in taken | set(out)): continue
        # a part that is usually finished into something bigger is not an item to aim for
        if any(k in comps(j) and c >= 0.25 * total.get(k, 0) for j, c in total.items()): continue
        base = lambda x: re.sub(r"_\d$", "", x)  # dagon_2..5 are levels of one item
        if base(k) in {base(t) for t in taken | set(out)}: continue
        if k in BOOTS and k != "pavise" and any(b in BOOTS and b != "pavise" for b in taken | set(out)): continue
        out.append(k)
        if len(out) == n: break
    return out

def build(d):
    st = sorted(d["start_game_items"].items(), key=lambda x: -x[1])
    top = st[0][1] if st else 0
    start = [{"key": BYID[i], "name": name(BYID[i])} for i, c in st if i in BYID and c >= 0.15 * top][:7]
    total = {}
    for st_ in ("early_game_items", "mid_game_items", "late_game_items"):
        for i, c in d[st_].items():
            if i in BYID: total[BYID[i]] = total.get(BYID[i], 0) + c
    taken = set()
    early = pick(d["early_game_items"], 3, taken, total); taken |= set(early)
    mid = pick(d["mid_game_items"], 4, taken, total); taken |= set(mid)
    late = pick(d["late_game_items"], 6, taken, total)
    games = max(d["early_game_items"].values(), default=0)  # rough: buys of the most common early item
    return {"pos": 0, "matches": games, "patch": patch, "source": "pub", "start": start, "skills": [],
            "core": [{"key": k, "name": name(k)} for k in early + mid], "later": [{"key": k, "name": name(k)} for k in late],
            "talents": [], "best": [], "worst": []}

path = os.path.join(proj, "src/data/builds.json")
out = json.load(open(path, encoding="utf8"))
for npc in npcs:
    if npc in out:
        print(npc, "has a build, kept"); continue
    req = urllib.request.Request(f"https://api.opendota.com/api/heroes/{HID[npc]}/itemPopularity", headers={"User-Agent": "dotacampus-build-sync"})
    d = json.load(urllib.request.urlopen(req, timeout=60))
    b = build(d)
    assert b["core"], npc
    out[npc] = {"0": b}
    print(npc, [c["key"] for c in b["core"]], "| later", [c["key"] for c in b["later"]])
    time.sleep(1.5)
json.dump(out, open(path, "w", encoding="utf8"), indent=0, ensure_ascii=False)

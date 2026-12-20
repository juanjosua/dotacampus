"""Situational item model for the coach report, trained on parsed pro matches from OpenDota.

For every situational item, a logistic regression learns how likely a pro on a given hero is to buy it,
from the enemy lineup, the allied lineup and how long the game lasted. The report uses it to name items
the player skipped that pros on that hero almost always buy against such enemies, and which enemy
heroes push the item up the most (the reason).

Usage: python scripts/opendota/itemmodel.py <repo root> <patch> [<patch> ...]
Writes "items_model" into public/replay/benchmarks.json (benchmarks.py keeps it).
"""
import json, os, sys, urllib.parse, urllib.request
import numpy as np
from sklearn.linear_model import LogisticRegression

root, *patches = sys.argv[1:]
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, "cache", f"items_{'_'.join(patches)}.json")
ITEMS = [
    "black_king_bar", "lotus_orb", "nullifier", "monkey_king_bar", "spirit_vessel", "force_staff", "glimmer_cape",
    "silver_edge", "gem", "dust", "ward_sentry", "manta", "pipe", "crimson_guard", "heavens_halberd", "sheepstick",
    "orchid", "bloodthorn", "abyssal_blade", "eternal_shroud", "blade_mail", "ghost", "aeon_disk", "sphere",
    "shivas_guard", "assault", "disperser", "diffusal_blade", "solar_crest", "mage_slayer", "cyclone",
    "wind_waker", "satanic", "butterfly", "radiance", "travel_boots", "hurricane_pike", "boots_of_bearing", "guardian_greaves",
]
UA = {"User-Agent": "dotacampus-build-sync"}


def get(url, timeout=600):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout))


def fetch():
    if os.path.exists(CACHE):
        return json.load(open(CACHE))
    names = ",".join(f"'{i}'" for i in ITEMS)
    rows = []
    for patch in patches:
        sql = f"""SELECT pm.match_id, pm.player_slot, pm.hero_id, m.duration,
          (SELECT array_agg(DISTINCT e->>'key') FROM unnest(pm.purchase_log) e WHERE e->>'key' IN ({names})) items
          FROM player_matches pm JOIN matches m USING(match_id) JOIN match_patch mp USING(match_id)
          WHERE mp.patch = '{patch}' AND pm.purchase_log IS NOT NULL"""
        rows += get("https://api.opendota.com/api/explorer?" + urllib.parse.urlencode({"sql": sql}))["rows"]
        print(patch, len(rows))
    heroes = {h["id"]: h["name"].replace("npc_dota_hero_", "") for h in get("https://api.opendota.com/api/heroes")}
    games = {}
    for r in rows:
        if r["hero_id"] not in heroes:
            continue
        games.setdefault(r["match_id"], []).append([r["player_slot"] < 128, heroes[r["hero_id"]], r["duration"], r["items"] or []])
    data = [players for players in games.values() if len(players) == 10]
    os.makedirs(os.path.dirname(CACHE), exist_ok=True)
    json.dump(data, open(CACHE, "w"))
    return data


games = fetch()
heroes = sorted({p[1] for g in games for p in g})
H = {h: i for i, h in enumerate(heroes)}
n = len(heroes)
# features: own hero (n) | enemy heroes (n) | allied heroes (n) | game minutes / 10
rows, own, buys, gid = [], [], [], []
for gi, g in enumerate(games):
    for radiant, hero, duration, items in g:
        x = np.zeros(3 * n + 1, dtype=np.float32)
        x[H[hero]] = 1
        for r2, h2, _, _ in g:
            if h2 != hero:
                x[(n if r2 != radiant else 2 * n) + H[h2]] = 1
        x[-1] = duration / 600
        rows.append(x); own.append(hero); buys.append(set(items)); gid.append(gi)
X = np.array(rows)
gid = np.array(gid)
test = gid % 5 == 0
print(f"games {len(games)} players {len(X)} heroes {n}")

model = {"heroes": heroes, "items": {}}
for item in ITEMS:
    y = np.array([item in b for b in buys])
    if y.sum() < 300:
        print("skip", item, int(y.sum()), "buys")
        continue
    clf = LogisticRegression(C=0.5, max_iter=400).fit(X[~test], y[~test])
    p = clf.predict_proba(X[test])[:, 1]
    # how much the model beats "pros on this hero buy it x% of the time"
    rate = {h: y[~test][np.array(own)[~test] == h].mean() if (np.array(own)[~test] == h).any() else y.mean() for h in heroes}
    base = np.clip(np.array([rate[h] for h in np.array(own)[test]]), 1e-3, 1 - 1e-3)
    ll = lambda q: float(-np.mean(y[test] * np.log(q) + (1 - y[test]) * np.log(1 - q)))
    clf = LogisticRegression(C=0.5, max_iter=400).fit(X, y)
    w = clf.coef_[0]
    model["items"][item] = {
        "b": round(float(clf.intercept_[0]), 3), "own": [round(float(v), 3) for v in w[:n]],
        "enemy": [round(float(v), 3) for v in w[n:2 * n]], "ally": [round(float(v), 3) for v in w[2 * n:3 * n]],
        "min10": round(float(w[-1]), 3), "buys": int(y.sum()),
        "test": {"logloss": round(ll(np.clip(p, 1e-6, 1 - 1e-6)), 4), "logloss_hero_rate": round(ll(base), 4)},
    }
    print(f"{item:18} buys {int(y.sum()):6}  logloss {ll(np.clip(p, 1e-6, 1 - 1e-6)):.4f}  hero rate only {ll(base):.4f}")

model["games"] = len(games)
model["patches"] = patches
path = os.path.join(root, "public", "replay", "benchmarks.json")
bench = json.load(open(path))
bench["items_model"] = model
json.dump(bench, open(path, "w"), separators=(",", ":"))
print("items", len(model["items"]), "benchmarks bytes", os.path.getsize(path))

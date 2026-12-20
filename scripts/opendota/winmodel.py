"""Win-chance model for the coach report, trained on parsed pro matches from OpenDota.

Each sample is one minute of one game: net worth and XP lead, towers and barracks each side has lost,
which side holds the Aegis, and the minute. A LightGBM model learns "this side won" from them; every
sample is added from both sides' view (lead flipped, result flipped) so the model treats sides alike.
The trees are exported as plain arrays that replay/src/lib/coach/winchance.js walks in the browser.

Usage: python scripts/opendota/winmodel.py <repo root> <patch> [<patch> ...]
Writes "win" into public/replay/benchmarks.json (benchmarks.py keeps it).
"""
import json, os, sys, urllib.parse, urllib.request
import numpy as np
import lightgbm as lgb

root, *patches = sys.argv[1:]
CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "cache", f"win_{'_'.join(patches)}.json")
FEATURES = ["minute", "nw_lead_k", "xp_lead_k", "towers_lost", "enemy_towers_lost", "rax_lost", "enemy_rax_lost", "aegis", "enemy_aegis"]


def fetch():
    if os.path.exists(CACHE):
        return json.load(open(CACHE))
    sql = f"""SELECT m.radiant_win, m.radiant_gold_adv, m.radiant_xp_adv, m.objectives FROM matches m JOIN match_patch mp USING(match_id)
     WHERE mp.patch IN ({",".join(f"'{p}'" for p in patches)}) AND m.radiant_gold_adv IS NOT NULL AND m.radiant_xp_adv IS NOT NULL AND m.objectives IS NOT NULL"""
    url = "https://api.opendota.com/api/explorer?" + urllib.parse.urlencode({"sql": sql})
    rows = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "dotacampus-build-sync"}), timeout=600))["rows"]
    keep = []
    for r in rows:  # keep only what the model needs, so the cache stays small
        objs = []
        for o in r["objectives"]:
            key = o.get("key") or ""
            if o["type"] == "building_kill" and ("tower" in key or "rax" in key):
                objs.append([o["time"], "rad" if "goodguys" in key else "dire", "rax" if "rax" in key else "tower"])
            elif o["type"] == "CHAT_MESSAGE_AEGIS" and o.get("player_slot") is not None:
                objs.append([o["time"], "rad" if o["player_slot"] < 128 else "dire", "aegis"])
        keep.append({"win": r["radiant_win"], "gold": r["radiant_gold_adv"], "xp": r["radiant_xp_adv"], "objs": objs})
    os.makedirs(os.path.dirname(CACHE), exist_ok=True)
    json.dump(keep, open(CACHE, "w"))
    return keep


def state(objs, t, side):
    """Objective counts at second t from `side`'s view (side is 'rad' or 'dire')."""
    other = "dire" if side == "rad" else "rad"
    lost = lambda who, kind: sum(1 for o in objs if o[0] <= t and o[1] == who and o[2] == kind)
    aegis = lambda who: any(o[2] == "aegis" and o[1] == who and t - 300 < o[0] <= t for o in objs)
    return [lost(side, "tower"), lost(other, "tower"), lost(side, "rax"), lost(other, "rax"), int(aegis(side)), int(aegis(other))]


def logloss(y, p):
    return float(-np.mean(y * np.log(p) + (1 - y) * np.log(1 - p)))


games = fetch()
X, y, g = [], [], []
for gi, r in enumerate(games):
    for m in range(min(len(r["gold"]), len(r["xp"]))):
        nw, xp = r["gold"][m] / 1000, r["xp"][m] / 1000
        X.append([m, nw, xp, *state(r["objs"], m * 60, "rad")]); y.append(int(r["win"])); g.append(gi)
        X.append([m, -nw, -xp, *state(r["objs"], m * 60, "dire")]); y.append(int(not r["win"])); g.append(gi)
X, y, g = np.array(X, dtype=float), np.array(y), np.array(g)

test = g % 5 == 0  # whole games held out, so minutes of one game never leak between train and test
params = dict(objective="binary", num_leaves=15, learning_rate=0.05, min_data_in_leaf=200, feature_fraction=0.9, verbose=-1)
p = lgb.train(params, lgb.Dataset(X[~test], y[~test]), num_boost_round=200).predict(X[test])
base = lgb.train(params, lgb.Dataset(X[~test][:, :3], y[~test]), num_boost_round=200).predict(X[test][:, :3])
score = {"accuracy": round(float(((p > 0.5) == y[test]).mean()), 3), "logloss": round(logloss(y[test], p), 4),
         "logloss_nw_xp_only": round(logloss(y[test], base), 4)}
print(f"games {len(games)} samples {len(y)} | held-out games: {score}")

# Final model on every game. Trees become [feature, threshold, left, right] nodes; a negative child -k is leaf k-1.
model = lgb.train(params, lgb.Dataset(X, y, feature_name=FEATURES), num_boost_round=200)
trees = []
for info in model.dump_model()["tree_info"]:
    nodes, leaves = [], []

    def walk(n):
        if "leaf_value" in n:
            leaves.append(round(n["leaf_value"], 5))
            return -len(leaves)
        i = len(nodes)
        nodes.append(None)
        left, right = walk(n["left_child"]), walk(n["right_child"])
        nodes[i] = [n["split_feature"], n["threshold"], left, right]
        return i

    walk(info["tree_structure"])
    trees.append({"n": nodes, "l": leaves})

path = os.path.join(root, "public", "replay", "benchmarks.json")
bench = json.load(open(path))
bench["win"] = {"games": len(games), "patches": patches, "features": FEATURES, "trees": trees, "test": score}
json.dump(bench, open(path, "w"), separators=(",", ":"))
print("trees", len(trees), "benchmarks bytes", os.path.getsize(path))

# self-check: the browser walk (same rules, in Python) gives the model's own answer
def walk_trees(x):
    s = 0.0
    for t in trees:
        i = 0
        while i >= 0:
            f, thr, left, right = t["n"][i] if t["n"] else (0, 0, -1, -1)
            i = left if x[f] <= thr else right
            if not t["n"]:
                break
        s += t["l"][-i - 1]
    return 1 / (1 + np.exp(-s))
for row in X[:2000:250]:
    assert abs(walk_trees(row) - model.predict(row[None])[0]) < 1e-3
print("tree export ok")

"""Death-risk model: chance a hero dies in the next 10 seconds, learned from pro replays (our own dossiers).

Rows come from `node replay/bin/risk-features.mjs <pro dossier dir> <rows.csv>` (features in
replay/src/lib/coach/risk.js). Whole games are held out for the test score. Trees are exported for the
browser like the win model; a missing value (old dossiers have no HP or buildings) follows LightGBM's
default direction. Also stores how risky pros' own positions are (percentiles), the bar for "avoidable".

Usage: python scripts/opendota/riskmodel.py <repo root> <rows.csv>
"""
import json, os, sys
import numpy as np
import lightgbm as lgb
from sklearn.metrics import roc_auc_score

root, csv = sys.argv[1:]
head = open(csv).readline().strip().split(",")
death_ids = np.genfromtxt(csv, delimiter=",", skip_header=1, usecols=[2], dtype=str)
data = np.genfromtxt(csv, delimiter=",", skip_header=1, filling_values=np.nan)
game, y, X = data[:, 0].astype(int), data[:, 1].astype(int), data[:, 3:]
features = head[3:]
test = game % 5 == 0
params = dict(objective="binary", num_leaves=31, learning_rate=0.05, min_data_in_leaf=100, feature_fraction=0.9, verbose=-1)

p = lgb.train(params, lgb.Dataset(X[~test], y[~test]), num_boost_round=300).predict(X[test])
e = features.index("enemies_1200")
simple = lgb.train(params, lgb.Dataset(X[~test][:, [e]], y[~test]), num_boost_round=100).predict(X[test][:, [e]])
score = {"auc": round(roc_auc_score(y[test], p), 3), "auc_enemies_near_only": round(roc_auc_score(y[test], simple), 3),
         "base_rate": round(float(y.mean()), 4)}
print(f"games {len(set(game))} rows {len(y)} deaths-soon {y.sum()} | held-out games: {score}")

model = lgb.train(params, lgb.Dataset(X, y, feature_name=features), num_boost_round=300)
risk = model.predict(X)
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
        # missing value: 1 goes left, 0 goes right (LightGBM's default direction), 2 counts as 0 (missing_type None)
        miss = 2 if n.get("missing_type") == "None" else (1 if n.get("default_left", True) else 0)
        nodes[i] = [n["split_feature"], n["threshold"], left, right, miss]
        return i

    walk(info["tree_structure"])
    trees.append({"n": nodes, "l": leaves})

# "Avoidable" bar: how risky the 5-15 s before pro deaths looked; deaths above the pros' 80th percentile were rarer exposure
by_death = {}
for d, r in zip(death_ids, risk):
    if d:
        by_death.setdefault(d, []).append(r)
death_risk = np.array([np.mean(v) for v in by_death.values()])
avoidable_bar = round(float(np.quantile(death_risk, 0.8)), 4)
print("pro deaths", len(death_risk), "avoidable bar (80th percentile of pre-death risk)", avoidable_bar)

# self-check: the browser walk rules (missing values follow the default direction) give the model's answer
def walk_trees(x):
    s = 0.0
    for t in trees:
        i = 0
        while i >= 0:
            f, thr, left, right, miss_left = t["n"][i]
            v = 0.0 if (np.isnan(x[f]) and miss_left == 2) else x[f]
            i = (left if miss_left else right) if np.isnan(v) else (left if v <= thr else right)
        s += t["l"][-i - 1]
    return 1 / (1 + np.exp(-s))
check = list(np.where(np.isnan(X).any(1))[0][:20]) + list(np.where(~np.isnan(X).any(1))[0][:20])
for i in check:
    assert abs(walk_trees(X[i]) - risk[i]) < 1e-3, (i, walk_trees(X[i]), risk[i], len(trees), model.num_trees())
print("tree export ok on", len(check), "rows")

imp = sorted(zip(features, model.feature_importance("gain")), key=lambda x: -x[1])
print("most useful:", ", ".join(f"{f}" for f, _ in imp[:6]))
path = os.path.join(root, "public", "replay", "benchmarks.json")
bench = json.load(open(path))
bench["risk"] = {"games": int(len(set(game))), "features": features, "trees": trees, "test": score,
                 "avoidable": avoidable_bar, "pro_pct": {str(q): round(float(np.quantile(risk, q / 100)), 4) for q in (50, 75, 90, 95, 99)}}
json.dump(bench, open(path, "w"), separators=(",", ":"))
print("pro risk percentiles", bench["risk"]["pro_pct"], "| benchmarks bytes", os.path.getsize(path))

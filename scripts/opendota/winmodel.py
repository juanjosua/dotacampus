"""Win-chance model for the coach report: logistic regression of "Radiant won" on Radiant's net worth and
XP lead, fitted separately for each 5-minute stretch, from parsed pro matches on OpenDota.
Usage: python scripts/opendota/winmodel.py <repo root> <patch> [<patch> ...]
Adds "win" to public/replay/benchmarks.json (run benchmarks.py first; it rewrites the file)."""
import json, os, sys, urllib.parse, urllib.request
import numpy as np

root, *patches = sys.argv[1:]
SQL = """SELECT m.radiant_win, m.radiant_gold_adv, m.radiant_xp_adv FROM matches m JOIN match_patch mp USING(match_id)
 WHERE mp.patch IN ({}) AND m.radiant_gold_adv IS NOT NULL AND m.radiant_xp_adv IS NOT NULL"""
url = "https://api.opendota.com/api/explorer?" + urllib.parse.urlencode({"sql": SQL.format(",".join(f"'{p}'" for p in patches))})
rows = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "dotacampus-build-sync"}), timeout=300))["rows"]

BIN, LAST = 5, 60
bins = []
for start in range(0, LAST, BIN):
    X, y = [], []
    for r in rows:
        g, x = r["radiant_gold_adv"], r["radiant_xp_adv"]
        for m in range(start, min(start + BIN, len(g), len(x))):
            X.append([1.0, g[m] / 1000, x[m] / 1000])
            y.append(1.0 if r["radiant_win"] else 0.0)
    if len(set(y)) < 2 or len(y) < 200:
        break
    X, y = np.array(X), np.array(y)
    w = np.zeros(3)
    for _ in range(25):  # Newton steps with a small ridge so short games with huge leads stay finite
        p = 1 / (1 + np.exp(-X @ w))
        grad = X.T @ (p - y) + 0.1 * w
        hess = (X * (p * (1 - p))[:, None]).T @ X + 0.1 * np.eye(3)
        w -= np.linalg.solve(hess, grad)
    acc = float(((1 / (1 + np.exp(-X @ w)) > 0.5) == (y > 0.5)).mean())
    bins.append({"from": start, "bias": round(float(w[0]), 4), "nw": round(float(w[1]), 4), "xp": round(float(w[2]), 4), "acc": round(acc, 3)})

path = os.path.join(root, "public", "replay", "benchmarks.json")
bench = json.load(open(path))
bench["win"] = {"games": len(rows), "patches": patches, "bin": BIN, "bins": bins}
json.dump(bench, open(path, "w"), separators=(",", ":"))
print("games", len(rows), [(b["from"], b["nw"], b["xp"], b["acc"]) for b in bins])

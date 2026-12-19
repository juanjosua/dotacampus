"""Hero matchups and team-mates from Divine+ public games of the patch (OpenDota explorer, public_matches)
into src/data/matchups.json.
Usage: python scripts/opendota/matchups.py <project dir> <patch> <patch release date YYYY-MM-DD> [first match id]
Give a match id from a little before the release to skip the search for it (saves calls; OpenDota limits calls per day).
For each hero: [games, wins] against every enemy hero ("vs") and with every ally ("with").
Pro games are too few for fair pairs (most heroes have under 200), so this uses ranked public games
with an average rank of Divine or higher. The explorer times out on big scans, so it walks match ids in chunks."""
import datetime, json, os, sys, time, urllib.error, urllib.parse, urllib.request
from consts import load
proj, patch, day = sys.argv[1:4]
first = int(sys.argv[4]) if len(sys.argv) > 4 else None
heroes = load("heroes_od")
NPC = {v["id"]: v["name"].replace("npc_dota_hero_", "") for v in heroes.values()}
CHUNK = 5_000_000
RANK = 70  # rank_tier 70 = Divine


def query(sql, tries=40):
    url = "https://api.opendota.com/api/explorer?" + urllib.parse.urlencode({"sql": sql})
    for _ in range(tries):
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "dotacampus-build-sync"}), timeout=180))
            if d.get("err"): raise RuntimeError(d["err"])
            return d["rows"]
        except (urllib.error.URLError, RuntimeError, TimeoutError) as e:
            print("retry", e, flush=True); time.sleep(600 if "429" in str(e) else 60)
    if tries < 40: return None  # caller splits the chunk
    sys.exit("explorer kept failing")


def first_id_after(ts):
    lo, hi = 8_000_000_000, int(query("SELECT max(match_id) m FROM public_matches")[0]["m"])
    while hi - lo > 200_000:
        mid = (lo + hi) // 2
        r = query(f"SELECT start_time FROM public_matches WHERE match_id > {mid} ORDER BY match_id LIMIT 1")
        lo, hi = (mid, hi) if r and r[0]["start_time"] < ts else (lo, mid)
        time.sleep(1)
    return lo, hi


start = int(datetime.datetime.fromisoformat(day).replace(tzinfo=datetime.timezone.utc).timestamp())
lo, top = first or first_id_after(start)[0], int(query("SELECT max(match_id) m FROM public_matches")[0]["m"])
print("match ids", lo, top)
VS = """SELECT a h, b o, count(*) n, sum(CASE WHEN radiant_win THEN 1 ELSE 0 END) w FROM
 (SELECT radiant_win, radiant_team, dire_team FROM public_matches WHERE match_id > {a} AND match_id <= {b}
  AND avg_rank_tier >= {r} AND start_time >= {t}) m, unnest(radiant_team) a, unnest(dire_team) b GROUP BY a, b"""
WITH = """SELECT a h, b o, count(*) n, sum(CASE WHEN win THEN 1 ELSE 0 END) w FROM
 (SELECT radiant_win win, radiant_team t FROM public_matches WHERE match_id > {a} AND match_id <= {b} AND avg_rank_tier >= {r} AND start_time >= {t}
  UNION ALL SELECT NOT radiant_win, dire_team FROM public_matches WHERE match_id > {a} AND match_id <= {b} AND avg_rank_tier >= {r} AND start_time >= {t}) m,
 unnest(t) a, unnest(t) b WHERE a <> b GROUP BY a, b"""

out, games = {}, 0
def add(key, h, o, n, w):
    h, o = NPC.get(h), NPC.get(o)
    if h and o:
        cell = out.setdefault(h, {"vs": {}, "with": {}})[key].setdefault(o, [0, 0])
        cell[0] += n; cell[1] += w


def chunk(a, b):
    """Rows for match ids (a, b], cached on disk. A chunk the explorer rejects (it times out
    on dense id ranges with HTTP 400) is split in half, down to 250k ids, then skipped."""
    f = os.path.join(os.path.dirname(__file__), "cache", f"mu_{RANK}_{a}_{b}.json")
    if os.path.exists(f): return json.load(open(f))
    p = dict(a=a, b=b, r=RANK, t=start)
    vs = query(VS.format(**p), tries=3)
    wi = vs is not None and query(WITH.format(**p), tries=3)
    if vs is None or wi is None or wi is False:
        if b - a <= 250_000:
            print("skip", a, b, flush=True); return {"vs": [], "with": []}
        m = (a + b) // 2
        l, r = chunk(a, m), chunk(m, b)
        return {"vs": l["vs"] + r["vs"], "with": l["with"] + r["with"]}
    d = {"vs": vs, "with": wi}
    json.dump(d, open(f, "w"))
    time.sleep(2)
    return d


def save():
    json.dump({"patch": patch, "games": games // 25, "rank": "Divine+", "heroes": out},
              open(os.path.join(proj, "src/data/matchups.json"), "w"), separators=(",", ":"))


for a in range(lo, top, CHUNK):
    d = chunk(a, a + CHUNK)
    for r in d["vs"]:
        n, w = int(r["n"]), int(r["w"])
        add("vs", r["h"], r["o"], n, w)
        add("vs", r["o"], r["h"], n, n - w)  # the Dire hero's side of the same games
        games += n
    for r in d["with"]:
        add("with", r["h"], r["o"], int(r["n"]), int(r["w"]))
    print(a, "pairs so far", games, flush=True)
    if out: save()  # partial results stay usable if a later chunk stalls

assert out, "no rows"
save()
print(len(out), "heroes,", games // 25, "games")

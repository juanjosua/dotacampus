"""Translation helper. `python scripts/i18n-merge.py missing out.json` writes English strings that have no
Indonesian yet; `python scripts/i18n-merge.py add tr.json [missing.json]` merges {english: indonesian}, or a list in
the order of missing.json, into id.json.
Run `npm run i18n` first so src/i18n/en.json is current."""
import json, sys
en = json.load(open("src/i18n/en.json", encoding="utf8"))
idd = json.load(open("src/i18n/id.json", encoding="utf8"))
if sys.argv[1] == "missing":
    miss = [v for k, v in en.items() if k not in idd]
    json.dump(miss, open(sys.argv[2], "w", encoding="utf8"), ensure_ascii=False, indent=0)
    print(len(miss), "missing")
else:
    tr = json.load(open(sys.argv[2], encoding="utf8"))
    if isinstance(tr, list):  # translations in the same order as a `missing` file given as argv[3]
        src = json.load(open(sys.argv[3], encoding="utf8"))
        assert len(src) == len(tr), (len(src), len(tr))
        tr = dict(zip(src, tr))
    by = {v: k for k, v in en.items()}
    bad = [e for e in tr if e not in by]
    for e, i in tr.items():
        if e in by: idd[by[e]] = i
    json.dump(idd, open("src/i18n/id.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
    print(len(tr) - len(bad), "merged;", len(bad), "not found:", bad[:5])

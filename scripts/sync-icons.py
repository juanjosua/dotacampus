"""Download item and ability icons used by src/data/builds.json into public/items and public/abilities."""
import json, os, urllib.request
CDN = "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react"
b = json.load(open("src/data/builds.json", encoding="utf8"))
want = set()
for roles in b.values():
    for r in roles.values():
        for k in ("start", "core", "later"):
            want |= {("items", x["key"]) for x in r[k]}
        want |= {("abilities", x["key"]) for x in r["skills"]}
miss = []
for kind, key in sorted(want):
    p = f"public/{kind}/{key}.png"
    if os.path.exists(p): continue
    try:
        data = urllib.request.urlopen(f"{CDN}/{kind}/{key}.png", timeout=20).read()
        open(p, "wb").write(data)
    except Exception as e:
        miss.append(f"{kind}/{key}")
print(len(want), "icons;", "missing:", miss)

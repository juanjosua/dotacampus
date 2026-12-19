"""Shortcuts for hero-gen.py specs; hero-gen.py makes them available in every spec.
A(id, at, hero, label) ally token, E(id, at, label) enemy, K(id, kind, at) other token,
S(title, text, tokens, arrows, focus) step, R(from, to, tone) arrow. Coordinates are map units
(viewBox 0 0 100 94.55) or a place name from src/lib/map.ts."""
def A(id, at, hero=None, label=None):
    t = {"id": id, "kind": "ally", "at": at}
    if hero: t["hero"] = hero
    if label: t["label"] = label
    return t
def E(id, at, label):
    return {"id": id, "kind": "enemy", "label": label, "at": at}
def K(id, kind, at):
    return {"id": id, "kind": kind, "at": at}
def S(title, text, tokens=(), arrows=(), focus=None):
    s = {"title": title, "text": text}
    if tokens: s["tokens"] = list(tokens)
    if arrows: s["arrows"] = list(arrows)
    if focus: s["focus"] = focus
    return s
def R(a, b, tone=None):
    r = {"from": a, "to": b}
    if tone: r["tone"] = tone
    return r


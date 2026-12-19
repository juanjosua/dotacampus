"""Write src/content/heroes/<id>.ts files from a compact Python spec file (a list named HEROES).
Usage: python scripts/hero-gen.py spec.py   (then run scripts/hero-index.py)
The helpers in scripts/spec_helpers.py (A, E, K, S, R) are predefined in the spec."""
import json, os, runpy, sys
DATE = "2026-12-19"
def ts(v, ind=0):
    pad = "  " * ind
    if isinstance(v, dict):
        if not v: return "{}"
        inner = ",\n".join(f'{pad}  {k}: {ts(x, ind + 1)}' for k, x in v.items())
        return "{\n" + inner + f",\n{pad}}}"
    if isinstance(v, list):
        if v and all(isinstance(x, (int, float)) for x in v): return json.dumps(v)
        if not v: return "[]"
        return "[\n" + ",\n".join(f"{pad}  {ts(x, ind + 1)}" for x in v) + f",\n{pad}]"
    return json.dumps(v, ensure_ascii=False)
for h in runpy.run_path(sys.argv[1], init_globals=runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "spec_helpers.py")))["HEROES"]:
    g = {"id": h["id"], "role": h["role"], "difficulty": h["difficulty"], "meta": {"patch": "7.42", "lastUpdated": DATE},
         "identity": h["identity"], "curve": dict(zip(("early", "mid", "late"), h["curve"])),
         "spikes": [{"at": a, "what": w, "why": y} for a, w, y in h["spikes"]],
         "teamfight": dict(zip(("target", "position", "commit"), h["teamfight"])),
         "strongAgainst": [{"hero": a, "why": b} for a, b in h["strong"]],
         "weakAgainst": [{"hero": a, "why": b} for a, b in h["weak"]],
         "synergies": [{"hero": a, "why": b} for a, b in h["syn"]],
         "scenarios": [{**{k: s[k] for k in ("id", "title", "situation", "takeaway")},
                        "meta": {"patch": "7.42", "evergreen": True, "lastUpdated": DATE}, "steps": s["steps"]} for s in h["scen"]]}
    body = 'import type { HeroInput } from "@/schemas/guide.schema";\n\nconst hero: HeroInput = ' + ts(g) + ";\n\nexport default hero;\n"
    open(f"src/content/heroes/{h['id']}.ts", "w", encoding="utf8", newline="\n").write(body)
    print("wrote", h["id"])

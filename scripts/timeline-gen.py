"""Write src/content/timelines/<id>.ts from a Python spec with TIMELINES = {hero id: [4 phases]}, each phase a dict of
title, goal, loop, tips (list), avoid, ahead, behind. Phases are 0-10, 10-20, 20-30 and 30+ min.
Usage: python scripts/timeline-gen.py spec.py   (then run scripts/hero-index.py)"""
import json, runpy, sys
KEYS = ("title", "goal", "loop", "tips", "avoid", "ahead", "behind")
for hero, phases in runpy.run_path(sys.argv[1])["TIMELINES"].items():
    assert len(phases) == 4 and all(set(p) == set(KEYS) for p in phases), hero
    body = 'import type { TimelinePhase } from "@/schemas/guide.schema";\n\n// 0-10, 10-20, 20-30 and 30+ minutes\n'
    body += "const timeline: TimelinePhase[] = " + json.dumps([{k: p[k] for k in KEYS} for p in phases], ensure_ascii=False, indent=2) + ";\n\nexport default timeline;\n"
    open(f"src/content/timelines/{hero}.ts", "w", encoding="utf8", newline="\n").write(body)
    print("wrote", hero)

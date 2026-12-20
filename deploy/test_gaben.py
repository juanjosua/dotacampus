"""Self-check for Gaben's number check and fallbacks: python deploy/test_gaben.py (no API calls)."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gaben

report = {
    "player": {"hero": "sand_king", "role": "core", "won": False}, "duration": 1753,
    "grade": {"score": 74, "letter": "B"}, "story": ["Laning: 41 last hits."],
    "areas": [{"label": "Farming", "letter": "A", "score": 84, "rows": [{"label": "Last hits at 10:00", "you": 41, "pro": 45, "unit": ""}]},
              {"label": "Survival", "letter": "D", "score": 40, "rows": []}],
    "mistakes": [{"tag": "DEATH_NO_VISION", "t": 840, "title": "Avoidable death at 14:00", "detail": "No ward.", "fix": "Ward first."}],
    "biggest": {"tag": "DEATH_NO_VISION", "t": 840, "title": "Avoidable death at 14:00", "detail": "No ward.", "fix": "Ward first."},
    "items": [{"key": "blink", "t": 900, "proMin": 13}],
}
recurring = [{"tag": "LOW_KP", "games": 3}]
sheet = gaben.facts(report, recurring)
json.dumps(sheet)
assert any(d["name"] == "Minimap every creep wave" for d in sheet["drill_library"]), "recurring tag brings its drill"

good = {"verdict": "You had 41 last hits by 10:00 and died at 14:00.", "strengths": ["Farming A."], "focus": "Survival.",
        "drills": [{"name": "Ward-or-retreat rule", "how": "x", "minutes": 0, "measure": "y"}]}
bad = dict(good, verdict="You had 63 last hits and a blink at 17:20.")
assert gaben.bad_numbers(good, sheet) == []
assert gaben.bad_numbers(bad, sheet) == ["17:20", "63"]

os.environ.pop("ANTHROPIC_API_KEY", None)
assert gaben.opinion(report, recurring)["source"] == "template", "no key: template"
os.environ["ANTHROPIC_API_KEY"] = "test"
calls = []
def fake(answers):
    def ask(s, extra=None):
        calls.append(extra)
        return answers.pop(0)
    return ask
assert gaben.opinion(report, recurring, fake([good]))["source"] == "gaben"
calls.clear()
r = gaben.opinion(report, recurring, fake([bad, good]))
assert r["source"] == "gaben" and "63" in calls[1], "retry names the wrong numbers"
assert gaben.opinion(report, recurring, fake([bad, bad]))["source"] == "template", "two bad answers: template"
def boom(s, extra=None): raise RuntimeError("down")
assert gaben.opinion(report, recurring, boom)["source"] == "template"
t = gaben.template(report, recurring)
assert t["drills"][0]["name"] == "Ward-or-retreat rule" and "Farming" in t["strengths"][0]
print("gaben ok")

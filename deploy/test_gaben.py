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
# every Claude answer is logged, the rejected one too
import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute(gaben.EXAMPLES_SQL)
log = lambda sheet, answer, wrong, attempt: gaben.save_example(conn, "user", "r1", sheet, answer, wrong, attempt)
gaben.opinion(report, recurring, fake([bad, good]), log=log)
rows = conn.execute("SELECT attempt, ok, wrong FROM gaben_examples ORDER BY id").fetchall()
assert rows == [(1, 0, '["17:20", "63"]'), (2, 1, "[]")], rows
# export: one accepted chat, one preference pair
import tempfile, export_examples
db = os.path.join(tempfile.mkdtemp(), "ex.db")
c2 = sqlite3.connect(db); c2.execute(gaben.EXAMPLES_SQL)
gaben.opinion(report, recurring, fake([bad, good]), log=lambda *a: gaben.save_example(c2, "user", "r1", *a)); c2.commit()
out = tempfile.mkdtemp()
assert export_examples.export(db, out) == (1, 1)
chat = json.loads(open(os.path.join(out, "sft.jsonl")).readline())["messages"]
assert [m["role"] for m in chat] == ["system", "user", "assistant"] and "source" not in json.loads(chat[2]["content"])
pair = json.loads(open(os.path.join(out, "dpo.jsonl")).readline())
assert "63" in pair["rejected"] and "63" not in pair["chosen"]
# Ollama: works without an Anthropic key, and a full context (cut facts) is refused
import io, urllib.request
def fake_urlopen(reply):
    return lambda req, timeout=0: io.BytesIO(json.dumps(reply).encode())
real = urllib.request.urlopen
os.environ.pop("ANTHROPIC_API_KEY", None)
try:
    urllib.request.urlopen = fake_urlopen({"message": {"content": json.dumps(good)}, "prompt_eval_count": 2300, "eval_count": 350})
    r = gaben.opinion(report, recurring, ask=gaben.ask_ollama("qwen2.5:14b"))
    assert r["source"] == "gaben", r
    urllib.request.urlopen = fake_urlopen({"message": {"content": json.dumps(good)}, "prompt_eval_count": 4900, "eval_count": 300})
    assert gaben.opinion(report, recurring, ask=gaben.ask_ollama("qwen2.5:14b"))["source"] == "template", "cut facts are not used"
finally:
    urllib.request.urlopen = real
print("gaben ok")

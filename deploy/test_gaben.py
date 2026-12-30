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
        "drills": [{"name": n, "how": "You died at 14:00.", "minutes": 0, "measure": "y"} for n in ("Ward-or-retreat rule", "Minimap every creep wave")]}
bad = dict(good, verdict="You had 63 last hits and a blink at 17:20.")
assert gaben.bad_numbers(good, sheet) == []
assert gaben.bad_numbers(bad, sheet) == ["17:20", "63"]

# drills: worst mistake first, with this game's own facts, at most 3; the answer keeps to them
ward, minimap = sheet["drill_library"]
assert ward["how"].endswith("This game: avoidable death at 14:00.") and "This game" not in minimap["how"]
assert gaben.drills_for([{"tag": "LATE_CORE_ITEM", "title": "Blink Dagger came 6 minutes after the pro timing"}] * 3, [], "core")[0]["how"].count("Blink Dagger") == 2
assert gaben.drills_for([], [], "core") == [gaben.GENERIC_DRILL] and len(gaben.drills_for([{"tag": t, "title": "x"} for t in gaben.DRILLS], [], "core")) == 3
assert "camp" not in gaben.drills_for([{"tag": "LATE_CORE_ITEM", "title": "x"}], [], "support")[0]["how"], "supports leave the farm to their cores"
assert "exactly these" in gaben.problems(dict(good, drills=good["drills"][:1]), sheet)[0]
vague = dict(good, drills=[dict(good["drills"][0], how="Turn back when no ward covers you."), good["drills"][1]])
assert "avoidable death at 14:00" in gaben.problems(vague, sheet)[0], "a drill names this game's moment"

# comparisons are worked out in words, and answers that turn them round are refused
assert sheet["hero"] == "Sand King" and sheet["items"][0] == {"item": "Blink Dagger", "you": "15:00", "pro": "13:00", "timing": "2.0 min late"}
assert sheet["areas"][0]["rows"][0]["vs_pro"] == "worse"
assert gaben.vs_pro({"label": "Deaths per 10 min", "you": 2.4, "pro": 0.8}) == "worse" and gaben.vs_pro({"label": "XP at 10:00", "you": 99, "pro": 100}) == "about the same"
say = lambda v: gaben.problems(dict(good, verdict=v), sheet)
assert gaben.problems(good, sheet) == []
assert "fightsJoined" in say("You joined fights well (fightsJoined: 41).")[0] and say("Your xP was fine, 41 last hits.") == []
assert "2.0 min late" in say("You bought Blink earlier than pros do.")[0]
assert say("Your Blink Dagger was a great timing.") and say("Your items came earlier than pros.")
assert say("You had more last hits than pros.") == [] and say("Your last hits were ahead of pros.")
assert say("Your Blink came late.") == [] and say("Blink was not early.") == [] and say("Next game, get Blink earlier.") == []
assert say("Buy an Observer Ward first.") == [] and say("Your Force Staff saved you.") == ["Force Staff is not in the fact sheet"]
assert say("You lost to Riki.") == ["Riki is not in the fact sheet"] and say("You ended 9/9/9.") == ["the score 9/9/9 is not in the fact sheet"]

# praise for a number that was behind pros is refused, unless the area as a whole got an A or S
weak = json.loads(json.dumps(sheet)); weak["areas"][0]["grade"] = "C"
say_weak = lambda v: gaben.problems(dict(good, verdict=v), weak)
assert "not a strength" in say_weak("Your farming was very strong.")[0] and say_weak("You kept a high last hit count.")
assert say("Your farming was very strong.") == []
assert say_weak("Your farming was slow, but you joined fights well.") == [] and say_weak("Work on good farming.") == [] and say_weak("You had good fights and your farming was behind pros.") == []
assert "graded D" in say("Your survival was excellent.")[0] and say("Your survival was poor.") == [] and say("You had solid farming but struggled with survival.") == []
assert "not a strength" in gaben.problems(dict(good, strengths=["Farming was worse than pros."]), sheet)[0]
assert gaben.numbers_not_in("by 20 minutes", "20:00") == [] and gaben.numbers_not_in("by 21 minutes", "20:00") == ["21"]
assert gaben.drills_for([{"tag": "XP_BEHIND", "title": "XP at 10:00 is 67% of pro level"}], [], "core")[0]["how"].endswith("This game: XP at 10:00 is 67% of pro level.")
late_game = {**report, "items": [{"key": "blink", "t": None, "proMin": 13}, {"key": "sheepstick", "t": None, "proMin": 40}]}
assert [x["item"] for x in gaben.facts(late_game, [])["items"]] == ["Blink Dagger"], "a 29-minute game has no missing 40-minute item"
# a player who died once has no "two worst deaths" to watch
once = json.loads(json.dumps(sheet)); once["areas"][1]["rows"] = [{"label": "Deaths", "you": 1}]
review = dict(good, drills=[dict(good["drills"][0], how="Watch your two worst deaths, like 14:00."), good["drills"][1]])
assert "died 1 times" in gaben.problems(review, once)[0] and gaben.problems(review, sheet) == []
# time on the pro map comes with the pros' own share, and phases without one are left out
moved = gaben.facts(dict(report, movement={"games": 9, "phases": [{"pct": 70, "pros": 80}, {"pct": 60, "pros": None}, {"pct": 45, "pros": 40}]}), [])
assert [(m["label"], m["vs_pro"]) for m in moved["time_on_pro_spots"]] == [("0:00 to 10:00", "worse"), ("20:00 to 30:00", "better")]
assert sheet["time_on_pro_spots"] == []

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
assert rows == [(1, 0, '["the number 17:20 is not in the fact sheet", "the number 63 is not in the fact sheet"]'), (2, 1, "[]")], rows
# export: one accepted chat, one preference pair
import tempfile, export_examples
db = os.path.join(tempfile.mkdtemp(), "ex.db")
c2 = sqlite3.connect(db); c2.execute(gaben.EXAMPLES_SQL)
gaben.opinion(report, recurring, fake([bad, good]), log=lambda *a: gaben.save_example(c2, "user", "r1", *a)); c2.commit()
out = tempfile.mkdtemp()
assert export_examples.export(db, out) == (1, 1)
assert export_examples.tidy(["a.\n\nb ", ""]) == ["a. b"]
row = json.loads(open(os.path.join(out, "sft.jsonl")).readline())
chat = row["messages"]
assert row["weight"] == 0.5
assert [m["role"] for m in chat] == ["system", "user", "assistant"] and "source" not in json.loads(chat[2]["content"])
pair = json.loads(open(os.path.join(out, "dpo.jsonl")).readline())
assert "63" in pair["rejected"] and "63" not in pair["chosen"]
# recheck after a new prompt version: a good old answer is carried over, a bad one is left to rewrite
import build_examples
c3 = sqlite3.connect(":memory:"); c3.execute(gaben.EXAMPLES_SQL)
alone = dict(good, drills=good["drills"][:1])  # recheck has no recurring mistakes, so one drill
for ref, a in (("1:0", alone), ("2:0", dict(alone, verdict="You bought Blink early."))):
    gaben.save_example(c3, "pro", ref, {}, a, [], 1)
c3.execute("UPDATE gaben_examples SET prompt = 1")
both = [{"ref": "1:0", "report": report}, {"ref": "2:0", "report": report}]
build_examples.recheck(c3, both); build_examples.recheck(c3, both)
assert c3.execute("SELECT ref, ok FROM gaben_examples WHERE prompt = ? ORDER BY ref", (gaben.PROMPT_VERSION,)).fetchall() == [("1:0", 1), ("2:0", 0)]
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

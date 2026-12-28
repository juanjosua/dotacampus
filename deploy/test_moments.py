"""Self-check for the single-decision examples: python deploy/test_moments.py (no model calls)."""
import json, os, sqlite3, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gaben, moments

moment = {
    "t": 622,
    "before": {"hero": "Sven", "role": "core", "time": "10:12", "seconds_before_death": 10, "level": 7, "hp": "44%", "place": "enemy half", "ward_nearby": False,
               "allies_near": [{"hero": "Techies", "distance": "close", "hp": "64%"}], "enemies_seen_near": [{"hero": "Largo", "distance": "close", "hp": "45%"}],
               "enemies_missing": [{"hero": "Lion", "unseen_for": "23 seconds"}, {"hero": "Riki", "unseen_for": "31 seconds"}], "team_net_worth": "even",
               "danger_signals": ["low health (44%) with 1 enemy seen near you"]},
    "after": {"died_after_seconds": 10, "teammates_lost": 0, "enemies_killed": 0, "buildings_lost": 0, "buildings_taken": 0, "unused_save_items": []},
    "judged": {"avoidable": True, "why": ["the death was on the enemy half"]},
}
good = {"situation": "You were at 44% health on the enemy half with Largo close. Lion was missing for 23 seconds.",
        "decision": "Walking back was the better choice, because your health was low.",
        "rule": "If you are below half health on the enemy half, walk back to your tower before you farm again."}
say = lambda **k: moments.problems(dict(good, **k), moment)
assert say() == [], say()
assert "Lion was missing" in say(situation="You were low and Lion was close to you.")[0]
assert say(situation="Largo was close, Lion was missing.") == []
assert "enemies, not teammates" in say(decision="With two missing teammates, walking back was better.")[0]
assert "Techies was close" in say(situation="You were at 44% health with no allies nearby.")[0] and "not alone" in say(decision="You were alone, so walking back was better.")[0]
assert say(decision="Walking back to an ally was the better choice.") == []
assert "danger itself" in say(rule="If you notice danger signals, walk back to your tower.")[0]
assert "not happened yet" in say(situation="You died at 44% health.")[0]
prophet = json.loads(json.dumps(moment)); prophet["before"]["enemies_seen_near"][0]["hero"] = "Death Prophet"
assert moments.problems(dict(good, situation="You were at 44% health with Death Prophet close."), prophet) == []
assert "Axe" in say(decision="Axe jumped you, so walking back was better.")[0]
assert "63" in say(situation="You had 63% health.")[0]
assert "form" in say(rule="Always buy wards.")[0] and "form" in say(rule="If you are low. Go back.")[0]
assert "do not excuse" in say(decision="This death was unavoidable.")[0]
assert "is an enemy" in say(decision="Waiting for Lion to arrive was the better choice.")[0]
assert "tower" in say(situation="You were at 44% health near an enemy tower.")[0]
assert "over a minute" in say(situation="Lion and Riki were missing for over a minute.")[0]
# the rule's condition must be true for the moment
well = json.loads(json.dumps(moment)); well["before"].update(hp="88%", ward_nearby=True, enemies_missing=[], danger_signals=[])
rule = lambda r: moments.problems(dict(situation="You were at 88% health on the enemy half with Largo close.", decision="Walking back was the better choice.", rule=r), well)
assert "88%" in rule("If you are below half health, walk back and heal.")[0] and say(rule="If you are below half health, walk back and heal.") == []
assert "outnumbered" in rule("If you are outnumbered, leave towards your tower.")[0]
assert "no enemy was missing" in rule("If two enemies are missing, stay on your side of the river.")[0]
assert "ward" in rule("If there is no ward nearby, place one before you walk there.")[0]
assert rule("If you stand on the enemy half, keep your way back open.") == []
assert "you are Sven" in say(situation="You were at 44% health with Sven.")[0]
assert "88%" in moments.problems(dict(good, situation="Largo was close.", decision="With one enemy and low health, walking back was better.", rule="If you stand there, walk back to your tower."), well)[0]
assert moments.problems(dict(good, situation="Largo was close at low health.", decision="Walking back was better.", rule="If you stand there, walk back to your tower."), well) == []
assert "would not help" in say(decision="With Largo close but too weak to help, walking back was better.")[0]
assert "Techies had 64%" in say(situation="Techies was close but low on health.")[0]
assert say(situation="Largo was close but low on health.") == [] and say(situation="You were near Techies with low health.") == []
assert "not outnumbered" in say(decision="You were outnumbered, so walking back was better.")[0]
assert "enemy half" in say(situation="You were on your team's side of the river at 44% health.")[0]
home = json.loads(json.dumps(moment)); home["before"]["place"] = "own half"
assert "own half" in moments.problems(dict(good, situation="You were at 44% health on the enemy side.", rule="If you are below half health, walk back to your tower."), home)[0]
assert "own half" in moments.problems(dict(good, situation="You were at 44% health near your enemies' side of the map.", rule="If you are below half health, walk back to your tower."), home)[0]
assert "an enemy was missing" in say(rule="If no enemies are missing and you have low health, walk back and heal.")[0]
lone = json.loads(json.dumps(well)); lone["before"]["allies_near"] = []
assert "no ally was near" in moments.problems(dict(situation="You were at 88% health on the enemy half.", decision="Walking back was the better choice.", rule="If you see one ally nearby, wait for more allies first."), lone)[0]
assert "show up" in rule("If you see enemies near you, stay on your side of the river until they show up on the map.")[0]
assert say(rule="If an enemy is missing, stay on your side of the river until they show up on the map.") == []
assert "own half" in moments.problems(dict(good, situation="You were at 44% health.", rule="If you are on the enemy half, walk back to your tower."), home)[0]
assert "few seconds away" in rule("If an ally is a few seconds away, wait until they are next to you.")[0]
fair = json.loads(json.dumps(moment)); fair["judged"]["avoidable"] = False
assert moments.problems(good, fair) and moments.problems(dict(good, decision="This one was hard to avoid. Keep your save item ready."), fair) == []
assert moments.problems(dict(good, decision="This was not a mistake. Keep your save item ready."), fair) == []

assert "already close" in say(decision="You should have waited for Techies to arrive.")[0]
assert "already close" in say(rule="If you are below half health, wait until your ally arrives before you fight.")[0]
assert say(rule="If you are below half health, wait for more allies to arrive before you fight.") == []
far = json.loads(json.dumps(moment)); far["before"]["allies_near"][0]["distance"] = "a few seconds away"
assert moments.problems(dict(good, decision="Waiting for Techies to arrive was the better choice."), far) == []
assert "not a few seconds away" in say(situation="You were at 44% health. Largo was a few seconds away.")[0]

# a refused answer is retried with the reason, both are kept, and a second run has nothing left to do
tmp = tempfile.mkdtemp()
path, db, out = (os.path.join(tmp, n) for n in ("m.jsonl", "m.db", "o.jsonl"))
with open(path, "w", encoding="utf8") as f:
    f.write(json.dumps({"ref": "1:0:622", "tournament": True, "moment": moment}) + "\n")
answers, asked = [dict(good, rule="Be careful."), good], []
def ask(m, extra):
    asked.append(extra)
    return answers.pop(0)
moments.build(path, db, "test", None, ask); moments.build(path, db, "test", None, ask)
assert asked[0] is None and "form" in asked[1] and len(asked) == 2
assert sqlite3.connect(db).execute("SELECT ok FROM gaben_examples ORDER BY id").fetchall() == [(0,), (1,)]
assert moments.export(db, out) == 1
row = json.loads(open(out, encoding="utf8").readline())
assert row["weight"] == 1.0 and json.loads(row["messages"][2]["content"]) == good and '"t"' not in row["messages"][1]["content"]
print("moments ok")

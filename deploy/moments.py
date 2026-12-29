"""Single-decision training examples for Gaben: what you could know 10 seconds before a death, and a rule for next time.

Input: the JSON Lines file of `node replay/bin/pro-moments.mjs`. A local model on Ollama writes the answers; problems()
refuses one that uses a number, hero or item the sheet does not have, blames the player for enemies nobody could see,
turns the verdict round, or gives no "If ..., ..." rule. Same table as gaben.py's examples, in its own database.

Usage:
  python deploy/moments.py <moments.jsonl> <moments.db> --ollama qwen2.5:14b [--limit N]   resumes where it stopped
  python deploy/moments.py --export <moments.db> <out.jsonl>                               training file (adds to sft.jsonl)
"""
import json
import os
import re
import sqlite3
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gaben
from build_examples import origin
from export_examples import WEIGHTS

SCHEMA = {
    "type": "object",
    "properties": {"situation": {"type": "string"}, "decision": {"type": "string"}, "rule": {"type": "string"}},
    "required": ["situation", "decision", "rule"], "additionalProperties": False,
}
SYSTEM = """You are Gaben, the AI coach of Dotacampus, a Dota 2 learning site.
You get one moment of one player's game: "before" is what the player's team could know 10 seconds before the player died, "after" is what happened, and "judged" is the verdict, already worked out from pro games.
Write like a calm, direct coach: plain English, short sentences, "you" form.
Rules:
- Use only facts from the sheet. Copy every number exactly as it stands there: for "23 seconds" write "23 seconds", never "over 20 seconds" or "over a minute". Do not invent heroes, items, spells, places or events, and do not guess what a spell does.
- situation: 1 or 2 sentences on what you could know at that time: your health, who was near you, and which enemies were missing. Do not mention the death or anything from "after".
- Call health low only when it is below 50%, for you and for everyone else. Say "outnumbered" only when more enemies than teammates, you included, are listed near you. Say "alone" or "no allies near" only when no ally is listed as close.
- decision: 2 or 3 sentences. If avoidable is true, say what the better choice was at that moment and base it on the first of danger_signals. If it is false, say this one was hard to avoid and what still helps; do not call it a mistake. Enemies in enemies_missing were hidden: never say you saw them or should have known where they were, only that they were missing. Heroes in allies_near are teammates; all heroes in the enemies lists are enemies.
- rule: one sentence for the next game that starts with "If", takes one or two of danger_signals as the condition, and then names one concrete action. The condition must be true for this moment: write "below half health" only when your health was below 50%, "outnumbered" only when a danger signal says so. If danger_signals is empty, use another true fact from "before".
  Pick the action that answers that condition. Low health: go back and heal before you fight or farm again. Enemies missing: stay on your own side of the river until they show on the map. No ward: ask for or place a ward before you walk there. Outnumbered: leave towards your tower before the fight starts. An ally a few seconds away: wait until they are next to you. No ally close on the enemy half: go to the lane where a teammate is. An item in unused_save_items: press it as soon as an enemy jumps you.
  Say it in your own words. Never write "danger signals", "signals" or "avoidable" anywhere in the answer; name the danger itself. No hero names in it unless the rule only works against that hero.
- Keep it short. Do not list every hero and health number; keep the ones that mattered."""


def user_message(moment):
    return "Moment (JSON):\n" + json.dumps({k: moment[k] for k in ("before", "after", "judged")}, ensure_ascii=False)


SAW = re.compile(r"\b(you (?:could |can )?(?:see|saw|seen|spotted|noticed)|(?:is|are|was|were) (?:close|near|nearby|visible|in sight|next to|around)|approaching|coming)\b", re.I)
BLAME = re.compile(r"\b(mistake|avoidable|should(?: not|n't)? have|better choice|wrong)\b", re.I)
MIXED_UP = re.compile(r"\bmissing (?:\w+ )?(?:teammates?|allies|ally)\b|\b(?:teammates?|allies) (?:are|were|was|is) missing\b|\bfrom your team(?:'s|\u2019s)? (?:missing|enem)", re.I)
ALONE = re.compile(r"\b(?:no|without(?: any| an?)?|not have(?: any| an?)?) (?:\w+ )?(?:allies|ally|allied hero(?:es)?|teammates?)\b[^.,;]{0,15}\b(?:near|nearby|close|around|by)\b"
                   r"|\bno (?:nearby|close) (?:allies|ally|teammates?)\b|(?<!not )\balone\b", re.I)
LOW = re.compile(r"\b(?:below|under|less than) half\b|\blow (?:on )?(?:health|hp)\b|\b(?:health|hp) (?:is|was|being|gets|got) (?:\w+ )?low\b", re.I)
OTHERS = re.compile(r"\b(?:ally|allies|allied|teammates?|enem(?:y|ies)|heroes|their|both)\b", re.I)
DEATH = re.compile(r"\b(died|death|killed|dead|dying)\b", re.I)


def problems(answer, moment):
    """Everything wrong with an answer, as sentences the model can act on; empty when it is fine."""
    sheet = {k: moment[k] for k in ("before", "after", "judged")}
    text = " ".join(answer[k] for k in ("situation", "decision", "rule"))
    known = json.dumps(sheet, ensure_ascii=False)
    out = [f"the number {n} is not in the sheet" for n in gaben.numbers_not_in(text, known)]
    for n in gaben.names_not_in(text, known):
        out.append(f"{n} is not in the sheet")
    before, judged = moment["before"], moment["judged"]
    for e in before["enemies_missing"]:
        for clause in re.split(r"[.,;]|\bbut\b|\bwhile\b|\band\b", answer["situation"] + ". " + answer["decision"]):
            if e["hero"] in clause and SAW.search(clause) and not re.search(r"\b(missing|not|unseen|out of sight|hidden|unknown|never|n't)\b", clause, re.I):
                out.append(f'"{clause.strip()}": {e["hero"]} was missing, nobody could see them')
    if MIXED_UP.search(text):
        out.append("the missing heroes are enemies, not teammates")
    if any(a["distance"] == "close" for a in before["allies_near"]) and ALONE.search(text):
        out.append(f'{next(a["hero"] for a in before["allies_near"] if a["distance"] == "close")} was close to you, so you were not alone')
    if re.search(r"danger[ _]signals?\b", text, re.I):
        out.append('name the danger itself instead of writing "danger signals"')
    if DEATH.search(answer["situation"].replace("Death Prophet", "")):
        out.append("situation mentions the death, which had not happened yet")
    if not judged["avoidable"] and any(BLAME.search(s) and not gaben.NOT.search(s) and not re.search(r"\bunavoidable\b", s, re.I)
                                       for s in re.split(r"(?<=[.!?])\s+", answer["decision"])):
        out.append("this death was not avoidable, so do not call it a mistake")
    if judged["avoidable"] and re.search(r"\b(?:unavoidable|(?:not|n't) (?:really )?(?:avoidable|a mistake)|(?:could|can)(?: not|n't) (?:have )?(?:be|been)? ?avoid)", answer["decision"], re.I):
        out.append("this death was avoidable, so do not excuse it")
    if not re.match(r"If\b[^.]{10,}[,:][^.]{8,}\.?$", answer["rule"].strip()):
        out.append('the rule must be one sentence of the form "If ..., ..."')
    # the rule (and any "your low health") must describe this moment, or it teaches the wrong sign
    others = before["allies_near"] + before["enemies_missing"] + before["enemies_seen_near"]
    rule, signals = answer["rule"], " ".join(before["danger_signals"])
    if int(before["hp"].rstrip("%")) >= 50 and (LOW.search(rule) or any(LOW.search(c) and (re.search(r"\byou(?:r|'re)?\b", c, re.I) or not OTHERS.search(c) and not any(h["hero"] in c for h in others)) for c in re.split(r"[.,;]|\band\b", answer["situation"] + ". " + answer["decision"]))):
        out.append(f'your health was {before["hp"]}, so do not call it low or below half; use another condition')
    if re.search(r"\boutnumbered\b", rule, re.I) and "outnumbered" not in signals:
        out.append("you were not outnumbered, so the rule needs another condition")
    if re.search(r"\bmissing\b", rule, re.I) and not before["enemies_missing"]:
        out.append("no enemy was missing, so the rule needs another condition")
    if re.search(r"\bno (?:enem(?:y|ies)|heroes) (?:is|are) missing\b", rule, re.I) and before["enemies_missing"]:
        out.append("an enemy was missing, so the rule needs another condition")
    if not before["allies_near"] and re.search(r"^If you (?:see|have|are with|stand with) (?:one|two|an|a|your|only one|only an) (?:ally|allies|teammates?)\b", rule.strip(), re.I):
        out.append("no ally was near you, so the rule needs another condition")
    if not before["enemies_missing"] and re.search(r"\b(?:until|unless)\b[^.,]*\b(?:they|enem\w+|heroes|whereabouts|locations?)\b[^.,]*\b(?:show|appear|reappear|visible|known|clear|on the map|located|seen)", rule, re.I):
        out.append("no enemy was missing, so do not wait for enemies to show up; use another action")
    condition = rule.split(",")[0]
    if before["place"] == "own half" and re.search(r"\bon the enemy(?:'s)? (?:half|side)\b", condition, re.I):
        out.append("you were on your own half, so the rule needs another condition")
    if re.search(r"\b(?:ally|teammate)\b[^,]*\ba few seconds away", condition, re.I) and all(a["distance"] == "close" for a in before["allies_near"]):
        out.append("no ally was a few seconds away, so the rule needs another condition")
    if before["ward_nearby"] and re.search(r"\b(?:no|without)\b[^.,]{0,20}\bwards?\b", rule, re.I):
        out.append("there was a ward of the team nearby, so the rule needs another condition")
    if re.search(rf"\b(?:with|near|and|by) {re.escape(before['hero'])}\b", answer["situation"] + " " + answer["decision"]):
        out.append(f'you are {before["hero"]}, so do not name them as someone else')
    for e in before["enemies_missing"] + before["enemies_seen_near"]:
        if re.search(rf"\bwait(?:ing|ed)? for {re.escape(e['hero'])} to (?:arrive|join|help|come|reach|support|get)\b", text, re.I):
            out.append(f'{e["hero"]} is an enemy, not someone to wait for')
        if re.search(rf"{re.escape(e['hero'])}[^.,;]*\b(?:to|can|could) (?:help|support|assist)\b", text):
            out.append(f'{e["hero"]} is an enemy and would not help you')
    seen = before["allies_near"] + before["enemies_seen_near"]
    advice = answer["decision"] + " " + rule
    ARRIVE = r"(?:to )?(?:arrives?|joins?|reach(?:es)?|comes?|catch(?:es)? up|gets? (?:to|close))\b"
    for h in seen:
        name = re.escape(h["hero"])
        if h["distance"] == "close" and h in before["allies_near"] and re.search(rf"\bwait(?:ing|ed)? (?:for|until) {name} {ARRIVE}", advice, re.I):
            out.append(f'{h["hero"]} was already close to you, so do not wait for them to arrive')
        if h["distance"] == "close" and re.search(rf"\b{name} (?:is|was) (?:only |just |still )?a few seconds away", text):
            out.append(f'{h["hero"]} was close to you, not a few seconds away')
    if before["allies_near"] and all(a["distance"] == "close" for a in before["allies_near"]) and re.search(
            rf"\bwait(?:ing|ed)? (?:for|until) (?:they|them|(?:your|the|that) (?:ally|teammate)|(?:the |your )?nearby (?:ally|allies|teammates?)) {ARRIVE}", advice, re.I):
        out.append("your allies were already close to you, so do not wait for them to arrive")
    for clause in re.split(r"[.,;]|\band\b", answer["situation"] + ". " + answer["decision"]):
        named = [h for h in seen if h["hero"] in clause]
        if named and LOW.search(clause) and not re.search(r"\byou(?:r|'re)?\b[^.,;]*\b(?:health|hp)\b", clause, re.I) and all(int(h["hp"].rstrip("%")) >= 50 for h in named):
            out.append(f'{named[0]["hero"]} had {named[0]["hp"]} health, which is not low')
    if len(before["enemies_seen_near"]) <= len(before["allies_near"]) + 1 and re.search(r"(?<!not )\boutnumbered\b", answer["situation"] + " " + answer["decision"], re.I):
        out.append(f'you were not outnumbered: {len(before["enemies_seen_near"])} enemies against {len(before["allies_near"]) + 1} of your team')
    side = {"enemy half": r"(?<!not )\bon your (?:own |team(?:'s|\u2019s) )?(?:side|half)\b", "own half": r"(?<!not )\b(?:on|in|near) (?:the|your) enem(?:y|y's|ies'|ies’|y’s) (?:side|half)\b"}.get(before["place"])
    if side and re.search(side, answer["situation"], re.I):
        out.append(f'you were on the {before["place"]} of the map, not on the other side of the river')
    if re.search(r"\btowers?\b", answer["situation"], re.I):
        out.append("the sheet does not say there was a tower near")
    if re.search(r"\bover a minute\b", text, re.I) and not all(e["unseen_for"] == "not seen yet" or int(e["unseen_for"].split()[0]) >= 60 for e in before["enemies_missing"]):
        out.append("not every missing enemy was gone for over a minute")
    if before["ward_nearby"] and re.search(r"\b(no|without)\b[^.]{0,20}\bwards?\b", answer["situation"], re.I):
        out.append("there was a ward of the team nearby")
    if not before["ward_nearby"] and re.search(r"\b(?:you|your team) (?:had|have) (?:a |an )?(?:observer )?wards? ", answer["situation"], re.I):
        out.append("there was no ward of the team nearby")
    return list(dict.fromkeys(out))


def build(path, db, model, limit, ask=None):
    ask = ask or gaben.ask_ollama(model, system=SYSTEM, schema=SCHEMA, message=user_message)  # same context size as gaben.py, or Ollama reloads the model at every switch
    conn = sqlite3.connect(db, timeout=120)  # a reader may hold it for a while
    conn.execute(gaben.EXAMPLES_SQL)
    done = {r[0] for r in conn.execute("SELECT ref FROM gaben_examples WHERE ok = 1 AND prompt = ?", (gaben.PROMPT_VERSION,))}
    with open(path, encoding="utf8") as f:
        todo = [r for r in map(json.loads, f) if r["ref"] not in done][:limit]
    print(f"{len(done)} done, {len(todo)} to do", flush=True)
    accepted = silent = 0
    for i, row in enumerate(todo, 1):
        extra, ok, answered = None, False, False
        for attempt in (1, 2):
            try:
                answer = ask(row["moment"], extra)
            except Exception as e:  # noqa: BLE001 - counted below; three in a row stop the run
                print("model failed:", e)
                break
            answered = True
            wrong = problems(answer, row["moment"])
            gaben.save_example(conn, origin(row), row["ref"], row["moment"], answer, wrong, attempt, f"ollama:{model}")
            if not wrong:
                ok = True
                break
            extra = f"Your last answer had these mistakes: {'; '.join(wrong)}. Rewrite the whole answer without them, using only the sheet."
        conn.commit()
        accepted += ok
        silent = 0 if answered else silent + 1
        print(f"{i}/{len(todo)} {row['ref']} {'ok' if ok else 'refused'}", flush=True)
        if silent >= 3:
            sys.exit("the model gave no answer 3 times in a row (is it running?): stopped, run again to resume")
    print(f"accepted {accepted} of {len(todo)}")


def export(db, out):
    rows = sqlite3.connect(db).execute(
        "SELECT ref, origin, facts, answer FROM gaben_examples WHERE ok = 1 AND prompt = ? ORDER BY ref", (gaben.PROMPT_VERSION,)).fetchall()
    with open(out, "w", encoding="utf8") as f:
        for ref, kind, facts, answer in rows:
            f.write(json.dumps({"ref": ref, "weight": WEIGHTS[kind], "messages": [
                {"role": "system", "content": SYSTEM}, {"role": "user", "content": user_message(json.loads(facts))},
                {"role": "assistant", "content": answer}]}, ensure_ascii=False) + "\n")
    return len(rows)


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) == 3 and a[0] == "--export":
        print("examples", export(a[1], a[2]))
    elif len(a) >= 4 and "--ollama" in a:
        build(a[0], a[1], a[a.index("--ollama") + 1], int(a[a.index("--limit") + 1]) if "--limit" in a else None)
    else:
        sys.exit(__doc__)

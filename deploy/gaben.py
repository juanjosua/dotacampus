"""Gaben, the coach: writes the judge's opinion and personal drills for a saved coach report.

Claude writes from a compact fact sheet of the report. Every number in the answer must appear in the
fact sheet, or the answer is rejected (one retry with the offending numbers named, then a template).
Without ANTHROPIC_API_KEY the template is used, so the feature never breaks.
"""
import json
import os
import re

MODEL = "claude-opus-5-5"
PROMPT_VERSION = 1  # bump when SYSTEM or the fact sheet changes, so training data can be split by version

# Every Claude answer is kept as a training example for our own coach model (fact sheet in, answer out).
# Answers that failed the number check are kept too: they are the "rejected" side of preference pairs.
EXAMPLES_SQL = """CREATE TABLE IF NOT EXISTS gaben_examples (
  id INTEGER PRIMARY KEY, created INTEGER NOT NULL, origin TEXT NOT NULL, ref TEXT NOT NULL, model TEXT NOT NULL,
  prompt INTEGER NOT NULL, attempt INTEGER NOT NULL, facts TEXT NOT NULL, answer TEXT NOT NULL, wrong TEXT NOT NULL, ok INTEGER NOT NULL)"""


def save_example(conn, origin, ref, sheet, answer, wrong, attempt, model=MODEL):
    """origin: 'user' (a saved report) or 'pro' (offline builder); ref: report id or '<match>:<slot>'. No user ids."""
    conn.execute(
        "INSERT INTO gaben_examples (created, origin, ref, model, prompt, attempt, facts, answer, wrong, ok) VALUES (?,?,?,?,?,?,?,?,?,?)",
        (int(__import__("time").time()), origin, ref, model, PROMPT_VERSION, attempt, json.dumps(sheet, ensure_ascii=False),
         json.dumps(answer, ensure_ascii=False), json.dumps(wrong), 0 if wrong else 1),
    )

DRILLS = {
    "CS_BEHIND": {"name": "Last-hit lab", "how": "Demo Hero mode with your hero, no items bought. Last hit for 10 minutes without denying, then 10 minutes with denies.", "minutes": 20, "measure": "Count last hits at 10:00; aim for 60, then 70."},
    "XP_BEHIND": {"name": "XP range walk", "how": "In your next three games, stand where you can see the dying enemy creeps every wave of the first 10 minutes, even when you can't last hit.", "minutes": 0, "measure": "Level at 10:00 compared with this game."},
    "DEATH_NO_VISION": {"name": "Ward-or-retreat rule", "how": "Each time you cross the river before 20:00, say out loud which ward of yours covers you. No ward: turn back.", "minutes": 0, "measure": "Avoidable deaths per game in your next three reports."},
    "DEATH_ALONE": {"name": "Buddy minutes", "how": "For the first 20 minutes of your next three games, only enter the enemy half when a teammate is on screen with you.", "minutes": 0, "measure": "Time alone on the enemy half in the teamplay table."},
    "LATE_CORE_ITEM": {"name": "Farm route plan", "how": "Before the game, write your first two core items and the minute pros get them. In game, farm wave then nearest camp until each one is done.", "minutes": 5, "measure": "Minutes late on your core items."},
    "FEW_WARDS": {"name": "Ward on every restock", "how": "Buy an observer ward each time one is in stock and place it within a minute, on the route your cores will use next.", "minutes": 0, "measure": "Observer wards per 10 minutes."},
    "LOW_KP": {"name": "Minimap every creep wave", "how": "Look at the minimap every time a creep wave arrives. If three or more allies are together, walk to them.", "minutes": 0, "measure": "Kill participation and fights joined."},
    "MISSED_DETECTION": {"name": "Detection check at the draft", "how": "When the enemy picks an invisible hero, note it at the start and buy dust or sentries before your first big fight.", "minutes": 0, "measure": "Detection bought in games against invisible heroes."},
    "DEATH_LOST_FIGHT": {"name": "Count before you commit", "how": "In your next three games, before every fight count allies and enemies on screen. Fewer allies and below half HP: walk away.", "minutes": 0, "measure": "Deaths the report marks as lost fights."},
    "UNUSED_SAVE_ITEM": {"name": "Save-item reflex", "how": "In Demo Hero mode, have a friend or bots jump you 20 times; press your save item within half a second each time.", "minutes": 10, "measure": "Deaths with a save item ready in your next reports."},
    "OFF_PRO_MAP": {"name": "Copy the pro lane", "how": "Open the movement maps for your hero and copy where pros stand in the first 10 minutes for three games.", "minutes": 5, "measure": "% of your first 10 minutes on pro spots."},
}
GENERIC_DRILL = {"name": "Replay review", "how": "Watch your two worst deaths in the full replay from 20 seconds before, and write what you would do differently.", "minutes": 15, "measure": "Avoidable deaths next game."}

SCHEMA = {
    "type": "object",
    "properties": {
        "verdict": {"type": "string"},
        "strengths": {"type": "array", "items": {"type": "string"}},
        "focus": {"type": "string"},
        "drills": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"}, "how": {"type": "string"},
                    "minutes": {"type": "integer"}, "measure": {"type": "string"},
                },
                "required": ["name", "how", "minutes", "measure"],
                "additionalProperties": False,
            },
        },
    },
    "required": ["verdict", "strengths", "focus", "drills"],
    "additionalProperties": False,
}

SYSTEM = """You are Gaben, the AI coach of Dotacampus, a Dota 2 learning site. You are not Gabe Newell and have no link to Valve; Gaben is only your name.
You get the fact sheet of one player's game, worked out from the replay and compared with patch 7.42 pro players, plus the mistakes that keep coming back in the player's earlier saved games.
Write like a calm, direct coach who has watched the game: plain English, short sentences, "you" form, no hype, no insults.
Rules:
- Use only facts from the fact sheet. Every number you write (counts, minutes, times like 12:30, percentages) must appear in the fact sheet exactly. Do not estimate or round to new numbers. Do not invent heroes, items, spells or events that are not in it.
- verdict: 3 to 5 sentences: how the game went for this player, the one thing that cost the most, and what to keep doing.
- strengths: 1 or 2 short points, each tied to a fact (an area with grade A or S, a good item timing, fights joined).
- focus: one sentence naming the single area to fix next game.
- drills: 2 or 3 personal drills. Start from the drill library in the fact sheet for the player's mistakes; adapt the wording to this hero and this game. minutes is the practice time outside a real game (0 if it is done during games). If a mistake is in recurring_mistakes, say so in that drill.
- Do not repeat the report's tables; the player can see them."""


def facts(report, recurring):
    """The compact fact sheet Claude sees: the report minus tracks, clips and charts."""
    p = report["player"]
    keep = {
        "hero": p["hero"].replace("_", " "), "role": p["role"], "won": p["won"], "duration": report.get("duration"),
        "grade": report["grade"], "story": report.get("story", []),
        "areas": [{"area": a["label"], "grade": a["letter"], "score": a["score"],
                   "rows": [{k: r.get(k) for k in ("label", "you", "pro", "unit")} for r in a["rows"]]} for a in report.get("areas", [])],
        "mistakes": [{"tag": m["tag"], "time": clock(m["t"]), "title": m["title"], "detail": m["detail"]} for m in report.get("mistakes", [])],
        "items": [{"item": i["key"].replace("_", " "), "you": clock(i["t"]) if i.get("t") is not None else "not bought", "pro": f'{i["proMin"]}:00'} for i in report.get("items", [])],
        "teamplay": report.get("teamplay"),
        "movement_pct_on_pro_spots": [ph.get("pct") for ph in (report.get("movement") or {}).get("phases", [])] or None,
        "recurring_mistakes": recurring,
    }
    tags = {m["tag"] for m in report.get("mistakes", [])} | {r["tag"] for r in recurring}
    keep["drill_library"] = [DRILLS[t] for t in sorted(tags) if t in DRILLS] or [GENERIC_DRILL]
    return keep


def clock(t):
    t = int(t or 0)
    return f"{'-' if t < 0 else ''}{abs(t) // 60}:{abs(t) % 60:02d}"


NUMBER = re.compile(r"\d+(?::\d\d)?(?:\.\d+)?")


def bad_numbers(answer, fact_sheet):
    """Numbers in the answer that the fact sheet does not contain (single digits are allowed: 'two', ordinals)."""
    known = set(NUMBER.findall(json.dumps(fact_sheet)))
    text = " ".join([answer["verdict"], answer["focus"], *answer["strengths"],
                     *[f'{d["name"]} {d["how"]} {d["measure"]}' for d in answer["drills"]]])
    return sorted({n for n in NUMBER.findall(text) if len(n.replace(":", "").replace(".", "")) > 1 and n not in known})


def template(report, recurring):
    """No-AI opinion from the report's own sentences, used without a key or when Claude's answer fails the check."""
    biggest = report.get("biggest")
    good = [a for a in report.get("areas", []) if a["letter"] in ("S", "A")]
    weak = sorted(report.get("areas", []), key=lambda a: a["score"])
    verdict = " ".join(report.get("story", [])[:2])
    if biggest:
        verdict += f' The biggest problem: {biggest["title"].rstrip(".")}. {biggest["fix"]}'
    tags = [m["tag"] for m in report.get("mistakes", [])] + [r["tag"] for r in recurring]
    drills = []
    for t in dict.fromkeys(tags):
        if t in DRILLS:
            drills.append(DRILLS[t])
    return {
        "verdict": verdict.strip(),
        "strengths": [f'{a["label"]} was graded {a["letter"]}.' for a in good[:2]] or ["You finished the game; every replay is something to learn from."],
        "focus": f'Next game, work on {weak[0]["label"].lower()}.' if weak else "Keep the same plan next game.",
        "drills": (drills or [GENERIC_DRILL])[:3],
    }


def user_message(fact_sheet):
    """The user turn Claude sees; the export writes the same text so training matches use."""
    return "Fact sheet (JSON):\n" + json.dumps(fact_sheet, ensure_ascii=False)


def ask_claude(fact_sheet, extra=None):
    import anthropic  # only needed when a key is set

    client = anthropic.Anthropic()
    content = user_message(fact_sheet)
    if extra:
        content += "\n\n" + extra
    response = client.beta.messages.create(
        model=MODEL,
        max_tokens=16000,
        betas=["server-side-fallback-2026-07-01"],
        fallbacks="default",  # a policy decline is retried on a fallback model inside the same call
        system=SYSTEM,
        output_config={"effort": "medium", "format": {"type": "json_schema", "schema": SCHEMA}},
        messages=[{"role": "user", "content": content}],
    )
    if response.stop_reason in ("refusal", "max_tokens"):
        raise RuntimeError(f"stop reason {response.stop_reason}")
    text = next(b.text for b in response.content if b.type == "text")
    return json.loads(text)


def ask_ollama(model, num_ctx=5120, url="http://localhost:11434/api/chat"):
    """An `ask` for opinion() that runs an open model through a local Ollama server (no Claude).
    num_ctx 5120 keeps Qwen 2.5 14B fully on a 12 GB GPU and fits the largest fact sheets seen (about 3,800 tokens)."""
    import urllib.request

    def ask(fact_sheet, extra=None):
        content = user_message(fact_sheet) + ("\n\n" + extra if extra else "")
        body = {"model": model, "stream": False, "format": SCHEMA, "options": {"num_ctx": num_ctx},
                "messages": [{"role": "system", "content": SYSTEM}, {"role": "user", "content": content}]}
        req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
        r = json.load(urllib.request.urlopen(req, timeout=900))
        # Ollama silently drops the start of a prompt that does not fit; a full context means the facts were cut
        if r.get("prompt_eval_count", 0) + r.get("eval_count", 0) >= num_ctx - 16:
            raise RuntimeError(f"context full ({r.get('prompt_eval_count')} prompt tokens): facts may be cut")
        return json.loads(r["message"]["content"])

    return ask


def opinion(report, recurring, ask=ask_claude, log=None):
    """{verdict, strengths, focus, drills, source}; source is 'gaben' or 'template'.
    log(sheet, answer, wrong, attempt) is called for every Claude answer, accepted or not."""
    if ask is ask_claude and not os.environ.get("ANTHROPIC_API_KEY"):
        return template(report, recurring) | {"source": "template"}
    sheet = facts(report, recurring)
    extra = None
    for _ in range(2):
        try:
            answer = ask(sheet, extra)
        except Exception as e:  # noqa: BLE001 - any API failure falls back to the template
            print("gaben: model failed:", e)
            break
        wrong = bad_numbers(answer, sheet)
        if log:
            log(sheet, answer, wrong, _ + 1)
        if not wrong:
            answer["drills"] = answer["drills"][:3]
            return answer | {"source": "gaben"}
        extra = f"Your last answer used numbers that are not in the fact sheet: {', '.join(wrong)}. Rewrite it using only numbers from the fact sheet."
    return template(report, recurring) | {"source": "template"}

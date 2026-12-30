"""Gaben, the coach: writes the judge's opinion and personal drills for a saved coach report.

Claude writes from a compact fact sheet of the report. Comparisons with pros are worked out here in words, and
problems() rejects an answer with a number, item or hero the fact sheet does not have, or a comparison it
contradicts (one retry with the problems named, then a template).
Without ANTHROPIC_API_KEY the template is used, so the feature never breaks.
"""
import json
import os
import re

MODEL = "claude-opus-5-5"
PROMPT_VERSION = 4  # bump when SYSTEM or the fact sheet changes, so training data can be split by version

with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "names.json"), encoding="utf8") as _f:
    NAMES = json.load(_f)  # display names, from scripts/coach-names.mjs

# Rules of the current patch the model may have learned differently. Update together with src/config/patch.ts.
PATCH = {"version": "7.42", "facts": [
    "The first Tormentor spawns at 15:00.",
    "From 30:00, siege creeps join the waves every 2:30 instead of every 5:00.",
    "Invisibility runes give a Disguise buff.",
    "Pulled creeps walk more slowly away from their lane.",
]}

# Every Claude answer is kept as a training example for our own coach model (fact sheet in, answer out).
# Answers that failed the check are kept too: they are the "rejected" side of preference pairs.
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
    "CS_BEHIND": {"name": "Last-hit lab", "how": "Demo Hero mode with your hero, no items bought. Last hit for 10 minutes without denying, then 10 minutes with denies.", "minutes": 20, "measure": "Last hits at 10:00 compared with this game."},
    "XP_BEHIND": {"name": "XP range walk", "how": "In your next three games, stand where you can see the dying enemy creeps every wave of the first 10 minutes, even when you can't last hit.", "minutes": 0, "measure": "Level at 10:00 compared with this game."},
    "DEATH_NO_VISION": {"name": "Ward-or-retreat rule", "how": "In your next three games, before you leave your towers, say out loud which ward of your team covers the place you walk to. No ward: turn back.", "minutes": 0, "measure": "Avoidable deaths per game in your next three reports."},
    "DEATH_ALONE": {"name": "Buddy minutes", "how": "In your next three games, only walk past your own towers when a teammate is on screen with you.", "minutes": 0, "measure": "Time alone on the enemy half in the teamplay table."},
    "LATE_CORE_ITEM": {"name": "Farm route plan", "how": "Before the game, write your first two core items and the minute pros get them. In game, farm wave then nearest camp until each one is done.", "minutes": 5, "measure": "Minutes late on your core items."},
    "FEW_WARDS": {"name": "Ward on every restock", "how": "Buy an observer ward each time one is in stock and place it within a minute, on the route your cores will use next.", "minutes": 0, "measure": "Observer wards per 10 minutes."},
    "LOW_KP": {"name": "Minimap every creep wave", "how": "Look at the minimap every time a creep wave arrives. If three or more allies are together, walk to them.", "minutes": 0, "measure": "Kill participation and fights joined."},
    "MISSED_DETECTION": {"name": "Detection check at the draft", "how": "When the enemy picks an invisible hero, note it at the start and buy dust or sentries before your first big fight.", "minutes": 0, "measure": "Detection bought in games against invisible heroes."},
    "DEATH_LOST_FIGHT": {"name": "Count before you commit", "how": "In your next three games, before every fight count allies and enemies on screen. Fewer allies and below half HP: walk away.", "minutes": 0, "measure": "Deaths the report marks as lost fights."},
    "UNUSED_SAVE_ITEM": {"name": "Save-item reflex", "how": "In Demo Hero mode, have a friend or bots jump you 20 times; press your save item within half a second each time.", "minutes": 10, "measure": "Deaths with a save item ready in your next reports."},
    "OFF_PRO_MAP": {"name": "Copy the pro lane", "how": "Open the movement maps for your hero and copy where pros stand in the first 10 minutes for three games.", "minutes": 5, "measure": "% of your first 10 minutes on pro spots."},
}
GENERIC_DRILL = {"name": "Replay review", "how": "Open the full replay 20 seconds before the fight that went worst for your team, watch it to the end, and write what you would do differently.", "minutes": 15, "measure": "One change written down before your next game."}


# Supports leave the waves and camps to their cores
SUPPORT_ITEMS = {"name": "Item plan", "how": "Before the game, write your first two items and the minute pros get them. In game, buy wards first, then only parts of those two until you have them.", "minutes": 5, "measure": "Minutes late on your core items."}


def drills_for(mistakes, recurring, role):
    """At most 3 drills, for the worst mistakes first, each with what happened in this game."""
    out = []
    for tag in dict.fromkeys(m["tag"] for m in [*mistakes, *recurring]):  # mistakes come sorted by severity
        if tag in DRILLS:
            seen = [m["title"].rstrip(".") for m in mistakes if m["tag"] == tag][:2]
            if tag != "LATE_CORE_ITEM":  # those titles start with an item name
                seen = [t[0].lower() + t[1:] if t[1:2].islower() else t for t in seen]  # not "xP"
            drill = SUPPORT_ITEMS if tag == "LATE_CORE_ITEM" and role == "support" else DRILLS[tag]
            out.append({**drill, "how": drill["how"] + (f" This game: {'; '.join(seen)}." if seen else "")})
    return out[:3] or [GENERIC_DRILL]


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
- vs_pro and timing already say how the player compares with pros. Keep their meaning: an item marked late was not early, on time or a good timing, and a row marked worse is not a strength.
- patch.facts are rules of the current patch. They beat what you remember. Mention one only if it matters for this game.
- verdict: 3 to 5 sentences: how the game went for this player, the one thing that cost the most, and what to keep doing.
- strengths: 1 or 2 short points, each tied to a fact (an area with grade A or S, an item that was early or on time, fights joined).
- focus: one sentence naming the single area to fix next game.
- drills: one drill for each drill in the drill library, in the same order and with the same name, and no others. Adapt how it is done to this hero, and keep what the library says after "This game:", with its time or number. minutes is the practice time outside a real game (0 if it is done during games). If a mistake is in recurring_mistakes, say so in that drill.
- Do not repeat the report's tables; the player can see them."""


PHASES = ("0:00 to 10:00", "10:00 to 20:00", "20:00 to 30:00", "after 30:00")  # same cuts as replay/src/lib/coach/heat.js
LOWER_IS_BETTER = ("Deaths", "Avoidable deaths", "Time in danger")


def vs_pro(row):
    """'better', 'worse' or 'about the same' as pros; None when the row has nothing to compare."""
    you, pro = row.get("you"), row.get("pro")
    if not isinstance(you, (int, float)) or not isinstance(pro, (int, float)):
        return None
    if abs(you - pro) <= 0.05 * pro:
        return "about the same"
    return "worse" if (you > pro) == row["label"].startswith(LOWER_IS_BETTER) else "better"


def timing(item):
    """'2.5 min late', '1.2 min early' or 'on time' (within a minute of pros)."""
    if item.get("t") is None:
        return "not bought"
    late = item["t"] / 60 - item["proMin"]
    return "on time" if abs(late) <= 1 else f"{abs(late):.1f} min {'late' if late > 0 else 'early'}"


def name(kind, key):
    return NAMES[kind].get(key) or key.replace("_", " ").title()


def area_rows(area):
    if area["label"] == "Items":
        return []  # the items list has them
    return [{k: v for k, v in {**{k: r.get(k) for k in ("label", "you", "pro", "unit")}, "vs_pro": vs_pro(r)}.items() if v not in (None, "")}
            for r in area["rows"]]


def facts(report, recurring):
    """The compact fact sheet Claude sees: the report minus tracks, clips and charts."""
    p = report["player"]
    keep = {
        "patch": PATCH, "hero": name("heroes", p["hero"]), "role": p["role"], "won": p["won"], "duration": report.get("duration"),
        "grade": report["grade"], "story": report.get("story", []),
        "areas": [{"area": a["label"], "grade": a["letter"], "score": a["score"],
                   "rows": area_rows(a)} for a in report.get("areas", [])],
        "mistakes": [{"tag": m["tag"], "time": clock(m["t"]), "title": m["title"], "detail": m["detail"]} for m in report.get("mistakes", [])],
        "items": [{"item": name("items", i["key"]), "you": clock(i["t"]) if i.get("t") is not None else "not bought", "pro": f'{i["proMin"]}:00', "timing": timing(i)} for i in report.get("items", [])
                  if i.get("t") is not None or i["proMin"] * 60 <= (report.get("duration") or 0)],  # like the report: a game that ended first is no missing item
        "teamplay": report.get("teamplay"),
        # % of each part of the game spent where pros on this hero stand; pros themselves are far from 100
        "time_on_pro_spots": [{**row, "vs_pro": vs_pro(row)} for row in (
            {"label": label, "you": ph["pct"], "pro": ph["pros"], "unit": "%"}
            for label, ph in zip(PHASES, (report.get("movement") or {}).get("phases", []))
            if ph.get("pct") is not None and ph.get("pros") is not None)],
        "recurring_mistakes": recurring,
    }
    keep["drill_library"] = drills_for(report.get("mistakes", []), recurring, p["role"])
    return keep


def clock(t):
    t = int(t or 0)
    return f"{'-' if t < 0 else ''}{abs(t) // 60}:{abs(t) % 60:02d}"


NUMBER = re.compile(r"\d+(?::\d\d)?(?:\.\d+)?")


def bad_numbers(answer, fact_sheet):
    """Numbers in the answer that the fact sheet does not contain (single digits are allowed: 'two', ordinals)."""
    return numbers_not_in(answer_text(answer), json.dumps(fact_sheet))


def answer_text(answer):
    return " ".join([answer["verdict"], answer["focus"], *answer["strengths"],
                     *[f'{d["name"]} {d["how"]} {d["measure"]}' for d in answer["drills"]]])


def numbers_not_in(text, facts_text):
    known = set(NUMBER.findall(facts_text))
    known |= {n[:-3] for n in known if n.endswith(":00")}  # "20 minutes" for 20:00
    return sorted({n for n in NUMBER.findall(text) if len(n.replace(":", "").replace(".", "")) > 1 and n not in known})


# Cheap items any advice may name, whether or not this player bought them
ADVICE_ITEMS = {"Observer Ward", "Sentry Ward", "Observer and Sentry Wards", "Dust of Appearance", "Smoke of Deceit", "Town Portal Scroll"}


def names_not_in(text, facts_text):
    """Heroes and items in the text that the facts do not have. One-word item names are ordinary words
    too often ("Crown", "Tough"), so only longer ones are checked."""
    known = facts_text.lower()
    names = {*NAMES["heroes"].values(), *(i for i in NAMES["items"].values() if " " in i)} - ADVICE_ITEMS
    return sorted(n for n in names if n in text and n.lower() not in known and re.search(rf"\b{re.escape(n)}\b", text))


KDA = re.compile(r"\d+(?:\s*/\s*\d+)+")
ADVICE = re.compile(r"\b(should|need|try|aim|next|could|would|must|focus|work on|improv\w+)\b", re.I)
EARLY = re.compile(r"\b(earlier|early(?![- ](?:game|on\b))|ahead of|faster than|quicker than|before (?:the )?pros?)\b", re.I)
ON_TIME = re.compile(r"\b(on time|in time|timely|(?:good|great|solid|strong|excellent|impressive) (?:item )?timings?)\b", re.I)
LATE = re.compile(r"\b(late(?![- ]game)|later|delayed|slower|behind)\b", re.I)
ABOVE = re.compile(r"\b(ahead of|better than|more than|above|higher than|exceed\w*|surpass\w*|outperform\w*)\b[^,]*\bpros?\b", re.I)
BELOW = re.compile(r"\b(behind|below|lower than|less than|fewer than|worse than|short of)\b[^,]*\bpros?\b", re.I)
PRAISE = (r"(?:strong(?:ly)?|good|well|great|excellent(?:ly)?|exceptional(?:ly)?|impressive(?:ly)?|solid|high|top-notch|efficient(?:ly)?|outstanding"
          r"|superb|perfect|above average)")
METRICS = {"last hit": "Last hits", "gold": "Gold earned", "xp": "XP", "experience": "XP", "kill participation": "Kill participation"}
AREA_WORDS = {"Vision": "(?:vision|warding)", "Survival": "survival", "Fighting": "(?:fighting|team ?fights?)"}
WEAK = re.compile(r"\b(worse than|not great|poor(?:ly)?|struggled|below pros?)\b", re.I)
RAW = re.compile(r"\b(?:[a-z]{2,}[A-Z][a-z]+|[a-z]+_[a-z_]+)\b|\bvs pros?:|\(area:")  # field names of the fact sheet
NOT = re.compile(r"\b(not|n't|never|without|no)\b|n't\b", re.I)


def praises(word, text):
    """'strong farming', 'your farming was very strong': a good word right before the metric, or after 'is' or 'was'."""
    return bool(re.search(rf"\b{PRAISE}\b(?:[\s-]+\w+){{0,2}}?[\s-]+{word}|\b{word}\w*(?:\s+\w+){{0,3}}?\s+(?:was|were|is|are|remained)(?:\s+\w+)?\s+{PRAISE}\b", text, re.I))


def mentions(item, text):
    """Whether the text names the item, in full or by its everyday short name."""
    short = {"Boots of Speed": r"boots(?! of (?!speed))", "Blink Dagger": "blink", "Black King Bar": "bkb", "Eul's Scepter of Divinity": "eul'?s?",
             "Aghanim's Shard": "shard", "Aghanim's Scepter": "scepter"}.get(item)
    if item == "Boots of Speed" and re.search(r"\b(arcane|phase|tranquil|power|guardian|travel)\b", text, re.I):
        short = None
    return bool(re.search(rf"\b(?:{re.escape(item)}{'|' + short if short else ''})\b", text, re.I))


def contradictions(answer, sheet):
    """Claims about pros in the verdict and strengths that the fact sheet says are the other way round.
    shortcut: a word search per clause, so a claim worded in another way passes; use a second model as judge if that shows up."""
    out = [f'"{s}" is not a strength' for s in answer["strengths"] if WEAK.search(s)]
    rows = [r for a in sheet["areas"] for r in a["rows"]]
    for sentence in re.split(r"(?<=[.!?;])\s+", " ".join([answer["verdict"], *answer["strengths"]])):
        if ADVICE.search(sentence):
            continue
        for clause in re.split(r",? (?:but|while|although|though|however|whereas|despite|except|other than)\b", sentence):
            if NOT.search(clause):
                continue
            for area, word in AREA_WORDS.items():
                grade = next((a["grade"] for a in sheet["areas"] if a["area"] == area), "A")
                if grade in ("C", "D", "F") and praises(word, clause):
                    out.append(f'"{clause.strip()}": {area} was graded {grade}, so it is not a strength')
            named = [i for i in sheet["items"] if mentions(i["item"], clause)]
            for i in named:
                t = i["timing"]
                if (EARLY.search(clause) or ON_TIME.search(clause)) and ("late" in t or t == "not bought"):
                    out.append(f'"{clause.strip()}": {i["item"]} was {t}')
            if named and LATE.search(clause) and not EARLY.search(clause) and not any("late" in i["timing"] or i["timing"] == "not bought" for i in named):
                out.append(f'"{clause.strip()}": {named[0]["item"]} was {named[0]["timing"]}')
            if not named and re.search(r"\bitems?\b", clause, re.I) and (EARLY.search(clause) or ON_TIME.search(clause)):
                bought = [i["timing"] for i in sheet["items"] if i["timing"] != "not bought"]
                if bought and sum("late" in t for t in bought) * 2 > len(bought):
                    out.append(f'"{clause.strip()}": most of the items were late')
            for word, label in METRICS.items():
                marks = [r.get("vs_pro") for r in rows if r["label"].startswith(label)]
                if word in clause.lower() and marks:
                    if ABOVE.search(clause) and "better" not in marks:
                        out.append(f'"{clause.strip()}": {label} was not better than pros')
                    if BELOW.search(clause) and "worse" not in marks:
                        out.append(f'"{clause.strip()}": {label} was not worse than pros')
            for word, labels in [("farm", ("Last hits", "Gold earned")), *METRICS.items()]:
                # an area graded A or S may be praised even if one of its rows is behind pros
                marks = [r.get("vs_pro") for a in sheet["areas"] if a["grade"] not in ("S", "A") for r in a["rows"] if r["label"].startswith(labels)]
                if "worse" in marks and "better" not in marks and praises(word, clause):
                    out.append(f'"{clause.strip()}": {" and ".join([labels] if isinstance(labels, str) else labels)} was worse than pros, so it is not a strength')
    return list(dict.fromkeys(out))


def problems(answer, sheet):
    """Everything wrong with an answer, as sentences the model can act on; empty when it is fine."""
    facts_text = json.dumps(sheet, ensure_ascii=False)
    text = answer_text(answer)
    out = [f"the number {n} is not in the fact sheet" for n in bad_numbers(answer, sheet)]
    library = [d["name"] for d in sheet["drill_library"]]
    if [d["name"] for d in answer["drills"]] != library:
        out.append(f"the drills must be exactly these, in this order: {', '.join(library)}")
    else:
        for d, lib in zip(answer["drills"], sheet["drill_library"]):
            seen = lib["how"].partition("This game: ")[2]
            if NUMBER.search(seen) and not set(NUMBER.findall(seen)) & set(NUMBER.findall(d["how"] + " " + d["measure"])):
                out.append(f'the drill "{d["name"]}" must say what happened in this game: {seen}')
    out += [f'write plain words, not the field name "{k}"' for k in RAW.findall(text)]
    scores = {re.sub(r"\s", "", k) for k in KDA.findall(facts_text)}
    for k in KDA.findall(text):
        k = re.sub(r"\s", "", k)
        if k not in scores and (k.count("/") == 2 or "KDA" in text):
            out.append(f"the score {k} is not in the fact sheet")
    out += [f"{n} is not in the fact sheet" for n in names_not_in(text, facts_text)]
    deaths = next((r["you"] for a in sheet["areas"] for r in a["rows"] if r["label"] == "Deaths"), None)
    if deaths is not None and deaths < 2 and "worst deaths" in text:
        out.append(f"the drill asks for the worst deaths, but the player died {deaths} times")
    return out + contradictions(answer, sheet)


def template(report, recurring):
    """No-AI opinion from the report's own sentences, used without a key or when Claude's answer fails the check."""
    biggest = report.get("biggest")
    good = [a for a in report.get("areas", []) if a["letter"] in ("S", "A")]
    weak = sorted(report.get("areas", []), key=lambda a: a["score"])
    verdict = " ".join(report.get("story", [])[:2])
    if biggest:
        verdict += f' The biggest problem: {biggest["title"].rstrip(".")}. {biggest["fix"]}'
    return {
        "verdict": verdict.strip(),
        "strengths": [f'{a["label"]} was graded {a["letter"]}.' for a in good[:2]] or ["You finished the game; every replay is something to learn from."],
        "focus": f'Next game, work on {weak[0]["label"].lower()}.' if weak else "Keep the same plan next game.",
        "drills": drills_for(report.get("mistakes", []), recurring, report["player"]["role"]),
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


def ask_ollama(model, num_ctx=5120, url="http://localhost:11434/api/chat", system=SYSTEM, schema=SCHEMA, message=user_message):
    """An `ask` for opinion() that runs an open model through a local Ollama server (no Claude).
    num_ctx 5120 keeps Qwen 2.5 14B fully on a 12 GB GPU and fits the largest fact sheets seen (about 3,800 tokens)."""
    import urllib.request

    def ask(fact_sheet, extra=None):
        content = message(fact_sheet) + ("\n\n" + extra if extra else "")
        body = {"model": model, "stream": False, "format": schema, "options": {"num_ctx": num_ctx},
                "messages": [{"role": "system", "content": system}, {"role": "user", "content": content}]}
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
        wrong = problems(answer, sheet)
        if log:
            log(sheet, answer, wrong, _ + 1)
        if not wrong:
            answer["drills"] = answer["drills"][:3]
            return answer | {"source": "gaben"}
        extra = f"Your last answer had these mistakes: {'; '.join(wrong)}. Rewrite the whole answer without them, using only the fact sheet."
    return template(report, recurring) | {"source": "template"}

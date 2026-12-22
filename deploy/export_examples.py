"""Export saved Gaben examples as fine-tuning files for our own coach model.

Usage: python deploy/export_examples.py <coach.db> <out dir>
Writes two JSON Lines files:
  sft.jsonl  one chat per accepted answer: system prompt, fact sheet, answer ("ref" names the match and slot,
             so a test split can hold out whole matches; "weight" is how much it counts in training)
  dpo.jsonl  preference pairs: the same fact sheet with an answer that failed the number check (rejected)
             and the accepted rewrite (chosen)
Only examples from the current prompt version are written, and only the four answer fields.
"""
import json
import os
import sqlite3
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gaben

# Tournament games count double: players may not play every ranked game seriously
WEIGHTS = {"pro": 1.0, "ranked": 0.5, "user": 0.5}
FIELDS = ("verdict", "strengths", "focus", "drills")


def tidy(value):
    """Stray line breaks and double spaces inside the texts become one space; empty list entries go."""
    if isinstance(value, str):
        return " ".join(value.split())
    if isinstance(value, list):
        return [tidy(v) for v in value if v != ""]
    return {k: tidy(v) for k, v in value.items()} if isinstance(value, dict) else value


def clean(answer_json):
    a = json.loads(answer_json)
    return json.dumps({k: tidy(a[k]) for k in FIELDS} | {"drills": tidy(a["drills"][:3])}, ensure_ascii=False)


def export(db, out):
    conn = sqlite3.connect(db)
    rows = conn.execute(
        "SELECT ref, attempt, facts, answer, ok, origin FROM gaben_examples WHERE prompt = ? ORDER BY ref, created, attempt",
        (gaben.PROMPT_VERSION,),
    ).fetchall()
    os.makedirs(out, exist_ok=True)
    sft = dpo = 0
    with open(os.path.join(out, "sft.jsonl"), "w", encoding="utf8") as f_sft, open(os.path.join(out, "dpo.jsonl"), "w", encoding="utf8") as f_dpo:
        rejected = {}  # facts text -> last failed answer for it
        for ref, attempt, facts, answer, ok, origin in rows:
            if not json.loads(facts)["hero"]:
                continue  # the replay reader lost the hero, so the facts are empty too
            prompt = [{"role": "system", "content": gaben.SYSTEM}, {"role": "user", "content": gaben.user_message(json.loads(facts))}]
            if not ok:
                rejected[facts] = clean(answer)
                continue
            f_sft.write(json.dumps({"ref": ref, "weight": WEIGHTS[origin], "messages": prompt + [{"role": "assistant", "content": clean(answer)}]}, ensure_ascii=False) + "\n")
            sft += 1
            if facts in rejected:
                f_dpo.write(json.dumps({"ref": ref, "prompt": prompt, "chosen": clean(answer), "rejected": rejected.pop(facts)}, ensure_ascii=False) + "\n")
                dpo += 1
    return sft, dpo


if __name__ == "__main__":
    db, out = sys.argv[1:]
    sft, dpo = export(db, out)
    print(f"sft {sft} examples, dpo {dpo} pairs, in {out}")

"""Make Gaben training examples from pro replays (offline, on your own machine).

Input: the JSON Lines file of `node replay/bin/pro-reports.mjs <dossier dir> <reports.jsonl>`.
Each report goes through gaben.opinion with recurring mistakes left empty; every Claude answer
(accepted or not) is saved in <examples.db> with origin "pro", and export_examples.py turns that
database into training files. Reports already answered are skipped, so a stopped run can resume.

Usage:
  python deploy/build_examples.py <reports.jsonl> <examples.db> --dry-run     count and estimate cost, no API calls
  python deploy/build_examples.py <reports.jsonl> <examples.db> [--limit N]   needs ANTHROPIC_API_KEY
"""
import json
import os
import sqlite3
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gaben

# Claude Opus 5.5 list prices per million tokens; output includes thinking, so it is a rough guess
PRICE_IN, PRICE_OUT, OUT_TOKENS = 4.0, 20.0, 1500


def main(args):
    path, db = args[0], args[1]
    dry = "--dry-run" in args
    limit = int(args[args.index("--limit") + 1]) if "--limit" in args else None
    conn = sqlite3.connect(db)
    conn.execute(gaben.EXAMPLES_SQL)
    done = {r[0] for r in conn.execute("SELECT ref FROM gaben_examples WHERE origin = 'pro' AND ok = 1 AND prompt = ?", (gaben.PROMPT_VERSION,))}
    todo = []
    with open(path, encoding="utf8") as f:
        for line in f:
            row = json.loads(line)
            if row["ref"] not in done:
                todo.append(row)
    if limit is not None:
        todo = todo[:limit]

    tokens_in = sum((len(gaben.SYSTEM) + len(gaben.user_message(gaben.facts(r["report"], [])))) / 3.5 for r in todo)
    cost = tokens_in / 1e6 * PRICE_IN + len(todo) * OUT_TOKENS / 1e6 * PRICE_OUT
    print(f"{len(done)} done, {len(todo)} to do, about {tokens_in / max(1, len(todo)):.0f} input tokens each, "
          f"estimated ${cost:.2f} (retries add more)")
    if dry:
        return
    if not os.environ.get("ANTHROPIC_API_KEY"):
        sys.exit("ANTHROPIC_API_KEY is not set: nothing to do (use --dry-run for the estimate)")

    accepted = 0
    for i, row in enumerate(todo, 1):
        result = gaben.opinion(row["report"], [], log=lambda sheet, answer, wrong, attempt: gaben.save_example(
            conn, "pro", row["ref"], sheet, answer, wrong, attempt))
        conn.commit()  # after every report, so a stopped run keeps its work
        accepted += result["source"] == "gaben"
        print(f"{i}/{len(todo)} {row['ref']} {result['source']}", flush=True)
    print(f"accepted {accepted} of {len(todo)}")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    main(sys.argv[1:])

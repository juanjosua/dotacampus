"""Make Gaben training examples from pro replays (offline, on your own machine).

Input: the JSON Lines file of `node replay/bin/pro-reports.mjs <dossier dir> <reports.jsonl>`.
Each report goes through gaben.opinion with recurring mistakes left empty; every Claude answer
(accepted or not) is saved in <examples.db> with origin "pro" (tournament match) or "ranked", and export_examples.py turns that
database into training files. Reports already answered are skipped, so a stopped run can resume.

Usage:
  python deploy/build_examples.py <reports.jsonl> <examples.db> --dry-run     count and estimate cost, no API calls
  python deploy/build_examples.py <reports.jsonl> <examples.db> [--limit N]   needs ANTHROPIC_API_KEY
  python deploy/build_examples.py <reports.jsonl> <examples.db> --recheck     after a new PROMPT_VERSION: carry over old answers that
                                                     pass today's check, and mark the others as rejected so a normal run rewrites them
  python deploy/build_examples.py <reports.jsonl> <examples.db> --ollama qwen2.5:14b [--limit N]
                                                     a local open model through Ollama: free, about 16 s each on an RTX 3060
"""
import json
import os
import sqlite3
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gaben

# Claude Opus 5.5 list prices per million tokens; output includes thinking, so it is a rough guess
PRICE_IN, PRICE_OUT, OUT_TOKENS = 4.0, 20.0, 1500


def origin(row):
    return "pro" if row.get("tournament", True) else "ranked"


def recheck(conn, rows):
    """Old accepted answers against the new fact sheet: good ones become examples of this version, bad ones 'rejected'."""
    old = {r[0]: (r[1], r[2]) for r in conn.execute(
        "SELECT ref, answer, model FROM gaben_examples WHERE origin != 'user' AND ok = 1 AND prompt < ? ORDER BY prompt, id", (gaben.PROMPT_VERSION,))}
    have = {r[0] for r in conn.execute("SELECT ref FROM gaben_examples WHERE prompt = ?", (gaben.PROMPT_VERSION,))}
    kept = failed = 0
    for row in rows:
        if row["ref"] not in old or row["ref"] in have:
            continue
        answer, model = json.loads(old[row["ref"]][0]), old[row["ref"]][1]
        sheet = gaben.facts(row["report"], [])
        wrong = gaben.problems(answer, sheet)
        gaben.save_example(conn, origin(row), row["ref"], sheet, answer, wrong, 0, model)
        kept += not wrong
        failed += bool(wrong)
    conn.commit()
    print(f"carried over {kept}, to rewrite {failed}")


def main(args):
    path, db = args[0], args[1]
    dry = "--dry-run" in args
    ollama = args[args.index("--ollama") + 1] if "--ollama" in args else None

    limit = int(args[args.index("--limit") + 1]) if "--limit" in args else None
    conn = sqlite3.connect(db, timeout=120)  # a reader may hold it for a while
    conn.execute(gaben.EXAMPLES_SQL)
    done = {r[0] for r in conn.execute("SELECT ref FROM gaben_examples WHERE origin != 'user' AND ok = 1 AND prompt = ?", (gaben.PROMPT_VERSION,))}
    if "--recheck" in args:
        with open(path, encoding="utf8") as f:
            return recheck(conn, map(json.loads, f))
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
    print(f"{len(done)} done, {len(todo)} to do, about {tokens_in / max(1, len(todo)):.0f} input tokens each"
          + ("" if ollama else f", estimated ${cost:.2f} with Claude (retries add more)"))
    if ollama:
        print(f"with {ollama} on Ollama: free, roughly {len(todo) * 17 / 3600:.1f} hours at 17 s each")
    if dry:
        return
    ask, model = (gaben.ask_ollama(ollama), f"ollama:{ollama}") if ollama else (gaben.ask_claude, gaben.MODEL)
    if not ollama and not os.environ.get("ANTHROPIC_API_KEY"):
        sys.exit("ANTHROPIC_API_KEY is not set: nothing to do (use --dry-run for the estimate)")

    accepted = silent = 0
    for i, row in enumerate(todo, 1):
        answers = []

        def log(sheet, answer, wrong, attempt, ref=row["ref"], kind=origin(row)):
            answers.append(answer)
            gaben.save_example(conn, kind, ref, sheet, answer, wrong, attempt, model)

        result = gaben.opinion(row["report"], [], ask=ask, log=log)
        conn.commit()  # after every report, so a stopped run keeps its work
        accepted += result["source"] == "gaben"
        print(f"{i}/{len(todo)} {row['ref']} {result['source']}", flush=True)
        # No answer at all (not even a rejected one) means the model is unreachable: stop instead of skipping everything
        silent = 0 if answers else silent + 1
        if silent >= 3:
            sys.exit("the model gave no answer 3 times in a row (is it running?): stopped, run again to resume")
    print(f"accepted {accepted} of {len(todo)}")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    main(sys.argv[1:])

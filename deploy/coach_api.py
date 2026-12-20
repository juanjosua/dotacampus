"""Accounts, saved coach reports and goals for the replay coach (SQLite, stdlib only).

Routes (JSON in and out; the session is an HttpOnly cookie):
  POST /api/auth/register {username, password}   POST /api/auth/login {username, password}
  POST /api/auth/logout                          GET  /api/auth/me
  GET  /api/reports            (mine, newest first, full JSON, at most 100)
  POST /api/reports/<id>/gaben (owner; writes the judge's opinion into the report, 30 a day per user)
  POST /api/reports {report}   -> {id}           GET /api/reports/<id> (anyone with the id: share link)
  DELETE /api/reports/<id>     (owner only)
  GET  /api/goals   POST /api/goals {text, area?}   DELETE /api/goals/<id>
"""
import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import threading
import time

import gaben

DB_PATH = os.path.join(os.environ.get("STATE_DIRECTORY") or os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data"), "coach.db")
SESSION_DAYS = 60
MAX_BODY = 512 * 1024
USERNAME = re.compile(r"^[a-z0-9_]{3,24}$")
SHARE_ID = re.compile(r"^[A-Za-z0-9_-]{10,40}$")
AREAS = {"farm", "xp", "survival", "fight", "items", "vision"}

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL, pw TEXT NOT NULL, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS reports (id TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  match_id TEXT, hero TEXT, grade INTEGER, created INTEGER NOT NULL, body TEXT NOT NULL, UNIQUE(user_id, match_id, hero));
CREATE TABLE IF NOT EXISTS gaben_calls (user_id INTEGER NOT NULL, ts INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS goals (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  text TEXT NOT NULL, area TEXT, created INTEGER NOT NULL);
"""

_local = threading.local()  # holds the connection of the request being handled
_schema_ready = False
_failures = {}  # ip -> [count, first_failure_time]; slows down password guessing


def db():
    return _local.conn


def open_db():
    global _schema_ready
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    if not _schema_ready:
        conn.execute("PRAGMA journal_mode = WAL")
        conn.executescript(SCHEMA + gaben.EXAMPLES_SQL + ";")
        _schema_ready = True
    return conn


def hash_pw(password, salt=None):
    salt = salt or secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=2 ** 14, r=8, p=1, dklen=32)
    return f"scrypt${salt.hex()}${digest.hex()}"


def check_pw(password, stored):
    _, salt, _ = stored.split("$")
    return hmac.compare_digest(hash_pw(password, bytes.fromhex(salt)), stored)


class ApiError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code, self.message = code, message


def handle(h):
    """Entry point from serve.py for any /api/ path except the replay proxy."""
    # One connection per request, closed afterwards, so a failed write never leaves a lock behind
    _local.conn = open_db()
    try:
        status, payload, cookie = route(h)
    except ApiError as e:
        status, payload, cookie = e.code, {"error": e.message}, None
    except Exception:  # noqa: BLE001 - answer 500 instead of dropping the connection
        import traceback
        traceback.print_exc()
        status, payload, cookie = 500, {"error": "server error"}, None
    finally:
        _local.conn.rollback()
        _local.conn.close()
    body = json.dumps(payload).encode()
    h.send_response(status)
    h.send_header("Content-Type", "application/json")
    h.send_header("Content-Length", str(len(body)))
    h.send_header("Cache-Control", "no-store")
    if cookie is not None:
        h.send_header("Set-Cookie", cookie)
    h.end_headers_plain()
    h.wfile.write(body)


def read_json(h):
    # Requiring a JSON body blocks cross-site form posts (they cannot send this content type without CORS)
    if not h.headers.get("Content-Type", "").startswith("application/json"):
        raise ApiError(415, "send JSON")
    length = int(h.headers.get("Content-Length") or 0)
    if length > MAX_BODY:
        raise ApiError(413, "too large")
    try:
        data = json.loads(h.rfile.read(length) or b"{}")
    except ValueError:
        raise ApiError(400, "bad JSON")
    if not isinstance(data, dict):
        raise ApiError(400, "bad JSON")
    return data


def session_cookie(h, token, max_age):
    secure = "; Secure" if h.headers.get("X-Forwarded-Proto") == "https" or h.headers.get("CF-Visitor") else ""
    return f"dc_session={token}; Path=/; HttpOnly; SameSite=Lax; Max-Age={max_age}{secure}"


def current_user(h):
    for part in (h.headers.get("Cookie") or "").split(";"):
        name, _, value = part.strip().partition("=")
        if name == "dc_session" and value:
            row = db().execute(
                "SELECT u.id, u.username FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires > ?",
                (value, int(time.time()))).fetchone()
            if row:
                return row
    return None


def need_user(h):
    user = current_user(h)
    if not user:
        raise ApiError(401, "log in first")
    return user


def new_session(h, user_id):
    token = secrets.token_urlsafe(32)
    conn = db()
    conn.execute("DELETE FROM sessions WHERE expires < ?", (int(time.time()),))
    conn.execute("INSERT INTO sessions VALUES (?, ?, ?)", (token, user_id, int(time.time()) + SESSION_DAYS * 86400))
    conn.commit()
    return session_cookie(h, token, SESSION_DAYS * 86400)


def client_ip(h):
    return h.headers.get("CF-Connecting-IP") or h.client_address[0]


def throttle(h):
    count, since = _failures.get(client_ip(h), (0, time.time()))
    if time.time() - since > 900:
        _failures.pop(client_ip(h), None)
    elif count >= 10:
        raise ApiError(429, "too many tries, wait 15 minutes")


def fail(h):
    count, since = _failures.get(client_ip(h), (0, time.time()))
    _failures[client_ip(h)] = (count + 1, since)


def credentials(data):
    username = str(data.get("username", "")).strip().lower()
    password = str(data.get("password", ""))
    if not USERNAME.match(username):
        raise ApiError(400, "username: 3 to 24 letters, digits or _")
    if not 8 <= len(password) <= 200:
        raise ApiError(400, "password: at least 8 characters")
    return username, password


def report_summary(row):
    return {"id": row["id"], "created": row["created"], "report": json.loads(row["body"])}


def recurring_mistakes(conn, user_id, skip_id):
    """Mistake tags seen in two or more of the player's last 10 other saved games."""
    counts = {}
    rows = conn.execute("SELECT body FROM reports WHERE user_id = ? AND id != ? ORDER BY created DESC LIMIT 10", (user_id, skip_id))
    for r in rows:
        for tag in {m["tag"] for m in json.loads(r["body"]).get("mistakes", [])}:
            counts[tag] = counts.get(tag, 0) + 1
    return [{"tag": t, "games": n} for t, n in sorted(counts.items(), key=lambda x: -x[1]) if n >= 2]


def route(h):
    path = h.path.split("?")[0].rstrip("/")
    method = h.command
    conn = db()

    if path == "/api/auth/register" and method == "POST":
        throttle(h)
        username, password = credentials(read_json(h))
        try:
            cur = conn.execute("INSERT INTO users (username, pw, created) VALUES (?, ?, ?)", (username, hash_pw(password), int(time.time())))
            conn.commit()
        except sqlite3.IntegrityError:
            fail(h)
            raise ApiError(409, "that username is taken")
        return 200, {"username": username}, new_session(h, cur.lastrowid)

    if path == "/api/auth/login" and method == "POST":
        throttle(h)
        username, password = credentials(read_json(h))
        row = conn.execute("SELECT id, pw FROM users WHERE username = ?", (username,)).fetchone()
        if not row or not check_pw(password, row["pw"]):
            fail(h)
            raise ApiError(401, "wrong username or password")
        return 200, {"username": username}, new_session(h, row["id"])

    if path == "/api/auth/logout" and method == "POST":
        read_json(h)
        user = current_user(h)
        if user:
            conn.execute("DELETE FROM sessions WHERE user_id = ?", (user["id"],))
            conn.commit()
        return 200, {}, session_cookie(h, "", 0)

    if path == "/api/auth/me" and method == "GET":
        user = current_user(h)
        return 200, {"username": user["username"] if user else None}, None

    if path == "/api/reports" and method == "GET":
        user = need_user(h)
        rows = conn.execute("SELECT * FROM reports WHERE user_id = ? ORDER BY created DESC LIMIT 100", (user["id"],)).fetchall()
        return 200, {"reports": [report_summary(r) for r in rows]}, None

    if path == "/api/reports" and method == "POST":
        user = need_user(h)
        report = read_json(h).get("report")
        if not isinstance(report, dict) or not isinstance(report.get("player"), dict) or not isinstance(report.get("grade"), dict):
            raise ApiError(400, "not a coach report")
        match_id = str(report.get("matchId") or "")[:24]
        hero = str(report["player"].get("hero") or "")[:40]
        old = conn.execute("SELECT id FROM reports WHERE user_id = ? AND match_id = ? AND hero = ?", (user["id"], match_id, hero)).fetchone()
        rid = old["id"] if old else secrets.token_urlsafe(12)
        conn.execute("INSERT OR REPLACE INTO reports VALUES (?, ?, ?, ?, ?, ?, ?)",
                     (rid, user["id"], match_id, hero, int(report["grade"].get("score") or 0), int(time.time()), json.dumps(report)))
        conn.commit()
        return 200, {"id": rid}, None

    m = re.match(r"^/api/reports/([^/]+)/gaben$", path)
    if m and SHARE_ID.match(m.group(1)) and method == "POST":
        user = need_user(h)
        read_json(h)
        row = conn.execute("SELECT body FROM reports WHERE id = ? AND user_id = ?", (m.group(1), user["id"])).fetchone()
        if not row:
            raise ApiError(404, "report not found")
        day_ago = int(time.time()) - 86400
        if conn.execute("SELECT COUNT(*) FROM gaben_calls WHERE user_id = ? AND ts > ?", (user["id"], day_ago)).fetchone()[0] >= 30:
            raise ApiError(429, "Gaben has judged 30 games for you today; try again tomorrow")
        report = json.loads(row["body"])
        conn.execute("INSERT INTO gaben_calls VALUES (?, ?)", (user["id"], int(time.time())))
        conn.commit()
        rid = m.group(1)
        result = gaben.opinion(report, recurring_mistakes(conn, user["id"], rid),
                               log=lambda sheet, answer, wrong, attempt: gaben.save_example(conn, "user", rid, sheet, answer, wrong, attempt))
        report["gaben"] = result
        conn.execute("UPDATE reports SET body = ? WHERE id = ?", (json.dumps(report), m.group(1)))
        conn.commit()
        return 200, result, None

    m = re.match(r"^/api/reports/([^/]+)$", path)
    if m and SHARE_ID.match(m.group(1)):
        rid = m.group(1)
        if method == "GET":
            row = conn.execute("SELECT r.*, u.username FROM reports r JOIN users u ON u.id = r.user_id WHERE r.id = ?", (rid,)).fetchone()
            if not row:
                raise ApiError(404, "report not found")
            return 200, {**report_summary(row), "username": row["username"]}, None
        if method == "DELETE":
            user = need_user(h)
            conn.execute("DELETE FROM reports WHERE id = ? AND user_id = ?", (rid, user["id"]))
            conn.commit()
            return 200, {}, None

    if path == "/api/goals" and method == "GET":
        user = need_user(h)
        rows = conn.execute("SELECT id, text, area, created FROM goals WHERE user_id = ? ORDER BY created", (user["id"],)).fetchall()
        return 200, {"goals": [dict(r) for r in rows]}, None

    if path == "/api/goals" and method == "POST":
        user = need_user(h)
        data = read_json(h)
        text = str(data.get("text", "")).strip()[:200]
        area = data.get("area") if data.get("area") in AREAS else None
        if not text:
            raise ApiError(400, "write the goal")
        if conn.execute("SELECT COUNT(*) FROM goals WHERE user_id = ?", (user["id"],)).fetchone()[0] >= 20:
            raise ApiError(400, "at most 20 goals")
        cur = conn.execute("INSERT INTO goals (user_id, text, area, created) VALUES (?, ?, ?, ?)", (user["id"], text, area, int(time.time())))
        conn.commit()
        return 200, {"id": cur.lastrowid}, None

    m = re.match(r"^/api/goals/(\d{1,12})$", path)
    if m and method == "DELETE":
        user = need_user(h)
        conn.execute("DELETE FROM goals WHERE id = ? AND user_id = ?", (int(m.group(1)), user["id"]))
        conn.commit()
        return 200, {}, None

    raise ApiError(404, "no such API route")

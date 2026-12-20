"""Self-check for the coach API: python deploy/test_coach_api.py (uses a throwaway database)."""
import http.client, http.server, json, os, sys, tempfile, threading
from functools import partial
os.environ["STATE_DIRECTORY"] = tempfile.mkdtemp()
os.environ.pop("ANTHROPIC_API_KEY", None)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import serve

srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), partial(serve.Handler, directory=serve.ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()

def call(method, path, body=None, cookie=None, ctype="application/json"):
    c = http.client.HTTPConnection("127.0.0.1", srv.server_port)
    headers = {"Content-Type": ctype} if body is not None else {}
    if cookie: headers["Cookie"] = cookie
    c.request(method, path, json.dumps(body) if body is not None else None, headers)
    r = c.getresponse()
    data = json.loads(r.read() or b"{}")
    return r.status, data, (r.getheader("Set-Cookie") or "").split(";")[0]

s, d, ck = call("POST", "/api/auth/register", {"username": "Tester", "password": "longpassword"})
assert s == 200 and d["username"] == "tester" and ck.startswith("dc_session="), (s, d)
assert call("POST", "/api/auth/register", {"username": "tester", "password": "longpassword"})[0] == 409
assert call("POST", "/api/auth/register", {"username": "x", "password": "longpassword"})[0] == 400
assert call("POST", "/api/auth/login", {"username": "tester", "password": "wrongwrong"})[0] == 401
s, d, ck = call("POST", "/api/auth/login", {"username": "tester", "password": "longpassword"})
assert s == 200
assert call("GET", "/api/auth/me", cookie=ck)[1]["username"] == "tester"
assert call("GET", "/api/reports")[0] == 401
assert call("POST", "/api/reports", {"report": {}}, cookie=ck, ctype="text/plain")[0] == 415
rep = {"matchId": "1", "player": {"hero": "lina"}, "grade": {"score": 70, "letter": "B"}}
s, d, _ = call("POST", "/api/reports", {"report": rep}, cookie=ck); rid = d["id"]
assert s == 200
assert call("POST", "/api/reports", {"report": rep}, cookie=ck)[1]["id"] == rid, "same match+hero replaces"
assert call("GET", f"/api/reports/{rid}")[1]["report"]["grade"]["score"] == 70, "share link works logged out"
assert len(call("GET", "/api/reports", cookie=ck)[1]["reports"]) == 1
s, other, ck2 = call("POST", "/api/auth/register", {"username": "other", "password": "longpassword"})
call("DELETE", f"/api/reports/{rid}", cookie=ck2)
assert call("GET", f"/api/reports/{rid}")[0] == 200, "others cannot delete"
call("DELETE", f"/api/reports/{rid}", cookie=ck)
assert call("GET", f"/api/reports/{rid}")[0] == 404
rep2 = {"matchId": "2", "player": {"hero": "lina", "role": "core", "won": True}, "grade": {"score": 80, "letter": "A"}, "areas": [], "mistakes": [], "story": ["Good game."]}
rid2 = call("POST", "/api/reports", {"report": rep2}, cookie=ck)[1]["id"]
s, g, _ = call("POST", f"/api/reports/{rid2}/gaben", {}, cookie=ck)
assert s == 200 and g["source"] == "template" and g["drills"], (s, g)
assert call("GET", f"/api/reports/{rid2}")[1]["report"]["gaben"]["source"] == "template", "opinion saved into the report"
assert call("POST", f"/api/reports/{rid2}/gaben", {}, cookie=ck2)[0] == 404, "only the owner asks Gaben"
s, d, _ = call("POST", "/api/goals", {"text": "6 last hits a minute", "area": "farm"}, cookie=ck)
assert call("GET", "/api/goals", cookie=ck)[1]["goals"][0]["area"] == "farm"
call("DELETE", f"/api/goals/{d['id']}", cookie=ck)
assert call("GET", "/api/goals", cookie=ck)[1]["goals"] == []
call("POST", "/api/auth/logout", {}, cookie=ck)
assert call("GET", "/api/auth/me", cookie=ck)[1]["username"] is None
for _ in range(12): call("POST", "/api/auth/login", {"username": "tester", "password": "wrongwrong"})
assert call("POST", "/api/auth/login", {"username": "tester", "password": "longpassword"})[0] == 429, "throttled"
print("coach api ok")

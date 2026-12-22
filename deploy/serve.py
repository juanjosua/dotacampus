"""Serve the static Next.js export (site/) on 127.0.0.1:8003 for the Cloudflare tunnel."""
import http.server
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from functools import partial

import coach_api

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")


# Only Valve's Dota 2 replay files, so the proxy cannot be used to reach anything else
# Valve's replay servers: replayNNN.valve.net, and replayNNN.dota2.com.cn for the China clusters
REPLAY_URL = re.compile(r"^https?://replay\d{1,4}\.(valve\.net|dota2\.com\.cn)/570/\d{1,20}_\d{1,20}\.dem(\.bz2|\.zst)?$")


class Handler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.startswith("/api/replay?"):
            return self.proxy_replay()
        if self.path.startswith("/api/"):
            return coach_api.handle(self)
        super().do_GET()

    def do_POST(self):
        if self.path.startswith("/api/"):
            return coach_api.handle(self)
        self.send_error(405)

    def do_DELETE(self):
        self.do_POST()

    def end_headers_plain(self):
        # API responses set their own Cache-Control
        http.server.SimpleHTTPRequestHandler.end_headers(self)

    def translate_path(self, path):
        # Next 16 asks for "<dir>/__next.A.B.__PAGE__.txt" but the export writes "<dir>/__next.A/B/__PAGE__.txt"
        local = super().translate_path(path)
        head, name = os.path.split(local)
        if name.startswith("__next.") and name.endswith(".txt") and not os.path.exists(local):
            parts = name[len("__next."):-len(".txt")].split(".")
            nested = os.path.join(head, "__next." + parts[0], *parts[1:]) + ".txt"
            if os.path.exists(nested):
                return nested
        return local

    def proxy_replay(self):
        """Stream a replay file from Valve for the browser viewer (Valve sends no CORS headers)."""
        url = urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query).get("replay", [""])[0]
        if not REPLAY_URL.match(url):
            return self.send_error(400, "not a Dota 2 replay URL")
        try:
            up = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "dotacampus-replay"}), timeout=30)
        except urllib.error.HTTPError as e:
            # Valve answers 404 (or 403 from its cache) once a replay has expired
            return self.send_error(404 if e.code in (403, 404) else 502, "replay not available")
        except OSError:
            return self.send_error(502, "replay server unreachable")
        with up:
            self.send_response(200)
            self.send_header("Content-Type", "application/octet-stream")
            for h in ("Content-Length", "Last-Modified"):
                if up.headers.get(h):
                    self.send_header(h, up.headers[h])
            self.end_headers()
            try:
                while chunk := up.read(1 << 16):
                    self.wfile.write(chunk)
            except (BrokenPipeError, ConnectionResetError):
                pass  # the viewer cancelled the download

    def send_error(self, code, message=None, explain=None):
        # serve the site's own 404 page instead of the stdlib one
        if code == 404 and os.path.exists(os.path.join(ROOT, "404.html")):
            body = open(os.path.join(ROOT, "404.html"), "rb").read()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)
            return
        super().send_error(code, message, explain)

    def send_response(self, code, message=None):
        self.failed = code >= 400
        super().send_response(code, message)

    def end_headers(self):
        # hashed build assets never change; pages revalidate
        path = self.path.split("?")[0]
        if self.failed:
            cache = "no-store"  # else Cloudflare keeps a "not found" from the middle of a deploy for hours
        elif path.startswith("/_next/static/"):
            cache = "public, max-age=31536000, immutable"
        elif path.endswith("/") or path.endswith(".html"):
            # pages name hashed scripts; a stale page after a deploy would load scripts that are gone
            cache = "no-cache"
        else:
            cache = "public, max-age=300"
        self.send_header("Cache-Control", cache)
        super().end_headers()

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    http.server.ThreadingHTTPServer(("127.0.0.1", 8003), partial(Handler, directory=ROOT)).serve_forever()

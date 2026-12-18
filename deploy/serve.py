"""Serve the static Next.js export (site/) on 127.0.0.1:8003 for the Cloudflare tunnel."""
import http.server
import os
from functools import partial

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")


class Handler(http.server.SimpleHTTPRequestHandler):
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

    def end_headers(self):
        # hashed build assets never change; pages revalidate
        cache = "public, max-age=31536000, immutable" if self.path.startswith("/_next/static/") else "public, max-age=300"
        self.send_header("Cache-Control", cache)
        super().end_headers()

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    http.server.ThreadingHTTPServer(("127.0.0.1", 8003), partial(Handler, directory=ROOT)).serve_forever()

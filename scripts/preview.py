"""Buildless preview server with the same /mobile route as production."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

ROOT = Path(__file__).resolve().parent.parent / "public"

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        parts = urlsplit(self.path)
        if parts.path in ("/mobile", "/mobile/"):
            self.path = urlunsplit((parts.scheme, parts.netloc, "/mobile.html", parts.query, parts.fragment))
        super().do_GET()

if __name__ == "__main__":
    print("NexusFlow preview: http://127.0.0.1:8788", flush=True)
    ThreadingHTTPServer(("127.0.0.1", 8788), Handler).serve_forever()

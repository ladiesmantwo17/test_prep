"""Run the study desk and serve only the user's selected local book collection."""
import json
import mimetypes
import shutil
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
SOURCE = Path.home() / "Downloads" / "test book on c"
FILES = {name: ROOT / name for name in (
    "index.html", "desk.css", "desk.js", "notebook.js", "sheets.js", "questions.js",
    "traces.js", "sections.js", "Entrance.pdf", "Complete.pdf"
)}
BOOKS = {p.name: p for p in sorted(SOURCE.rglob("*.pdf")) if p.resolve().is_relative_to(SOURCE.resolve())}


class Desk(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.headers.get("Host") not in {"127.0.0.1:4186", "localhost:4186"}:
            self.send_error(403)
            return
        path = unquote(urlsplit(self.path).path)
        if path == "/sources":
            body = json.dumps(list(BOOKS)).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        if path.startswith("/sources/"):
            target = BOOKS.get(path[9:])
        else:
            target = FILES.get(path[1:] or "index.html")
        if not target or not target.is_file():
            self.send_error(404)
            return
        content_type = mimetypes.guess_type(target)[0] or "application/octet-stream"
        with target.open("rb") as stream:
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(target.stat().st_size))
            self.send_header("Cache-Control", "no-store")
            self.send_header("Cross-Origin-Resource-Policy", "same-origin")
            self.end_headers()
            try:
                shutil.copyfileobj(stream, self.wfile)
            except (ConnectionAbortedError, ConnectionResetError, BrokenPipeError):
                pass


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 4186), Desk).serve_forever()

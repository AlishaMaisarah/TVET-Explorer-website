"""
TVET Explorer Unified Web & News Review Dashboard Server.
Serves both the built React frontend (tvet-explorer/dist) and the
PIN-protected News Review Dashboard at /admin.

Runs on http://localhost:5000 (or PORT env var on Render).
"""

import sys
import os
import json
import hmac
import hashlib
import secrets
import shutil
import time
import mimetypes
import urllib.parse
from http.cookies import SimpleCookie
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path

# Paths
REVIEW_DIR = Path(__file__).resolve().parent
SCRAPER_DIR = REVIEW_DIR.parent
DEFAULT_DATA_DIR = SCRAPER_DIR / "data"
DATA_DIR = Path(os.environ.get("TVET_DATA_DIR", str(DEFAULT_DATA_DIR)))
REACT_DIR = SCRAPER_DIR.parent / "tvet-explorer"
REACT_DIST_DIR = REACT_DIR / "dist"
REACT_DATA_DIR = REACT_DIR / "src" / "data"
REACT_PUBLIC_DIR = REACT_DIR / "public"

PENDING_FILE = DATA_DIR / "pendingNews.json"
PUBLISHED_FILE = DATA_DIR / "publishedNews.json"
REJECTED_FILE = DATA_DIR / "rejectedNews.json"

REACT_PUBLISHED_JSON = REACT_DATA_DIR / "publishedNews.json"
REACT_NEWS_DATA_JS = REACT_DATA_DIR / "newsData.js"

TEMPLATE_FILE = REVIEW_DIR / "templates" / "index.html"

# Admin PIN & session configuration
ADMIN_PIN = os.environ.get("ADMIN_PIN", "1234")
SESSION_SECRET = os.environ.get("SESSION_SECRET") or secrets.token_hex(32)
SESSION_COOKIE_NAME = "tvet_admin_session"
SESSION_TTL_SECONDS = 12 * 60 * 60  # 12 hours

MIME_MAP = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".mjs": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".txt": "text/plain; charset=utf-8",
}

# Add scraper dir to path for on-demand scraping
sys.path.insert(0, str(SCRAPER_DIR))
try:
    from scraper import run_scraper
except ImportError:
    run_scraper = None


def seed_data_dir():
    """Ensure DATA_DIR exists and seed initial JSON files when using external storage."""
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if DATA_DIR.resolve() != DEFAULT_DATA_DIR.resolve():
        for filename in ("pendingNews.json", "publishedNews.json", "rejectedNews.json"):
            src = DEFAULT_DATA_DIR / filename
            dst = DATA_DIR / filename
            if not dst.exists() and src.exists():
                shutil.copy2(src, dst)


def create_session_token() -> str:
    expires = int(time.time()) + SESSION_TTL_SECONDS
    payload = str(expires)
    sig = hmac.new(SESSION_SECRET.encode("utf-8"), payload.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{payload}.{sig}"


def verify_session_token(token: str) -> bool:
    if not token or "." not in token:
        return False
    try:
        payload, sig = token.split(".", 1)
        expires = int(payload)
        if expires < int(time.time()):
            return False
        expected_sig = hmac.new(
            SESSION_SECRET.encode("utf-8"),
            payload.encode("utf-8"),
            hashlib.sha256,
        ).hexdigest()
        return hmac.compare_digest(sig, expected_sig)
    except Exception:
        return False


def safe_resolve_under(base_dir: Path, rel_path: str) -> Path | None:
    """Safely resolve a relative request path strictly inside base_dir."""
    try:
        base_resolved = base_dir.resolve()
        candidate = (base_resolved / rel_path.lstrip("/")).resolve()
        if candidate == base_resolved or candidate.is_relative_to(base_resolved):
            return candidate
    except Exception:
        pass
    return None


def load_json(filepath: Path) -> list[dict]:
    if not filepath.exists():
        return []
    try:
        with open(filepath, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else []
    except Exception:
        return []


def save_json(filepath: Path, data: list[dict]):
    filepath.parent.mkdir(parents=True, exist_ok=True)
    temp_file = filepath.with_suffix(".tmp")
    with open(temp_file, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    temp_file.replace(filepath)


def sync_to_react():
    """
    Sync publishedNews.json to tvet-explorer/src/data/publishedNews.json
    and update tvet-explorer/src/data/newsData.js so the React website
    immediately reflects approved articles.
    """
    published = load_json(PUBLISHED_FILE)

    # 1. Save publishedNews.json inside React src/data
    save_json(REACT_PUBLISHED_JSON, published)

    # 2. Re-generate newsData.js
    js_content = f"""// ============================================================
// TVET EXPLORER — PUBLISHED NEWS COLLECTION
// Auto-generated from news-scraper/data/publishedNews.json
// Last updated: {__import__('datetime').datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S UTC')}
// ============================================================

export const newsData = {json.dumps(published, ensure_ascii=False, indent=2)};
"""
    try:
        REACT_NEWS_DATA_JS.parent.mkdir(parents=True, exist_ok=True)
        with open(REACT_NEWS_DATA_JS, "w", encoding="utf-8") as f:
            f.write(js_content)
        print(f"[Sync] Successfully exported {len(published)} articles to {REACT_NEWS_DATA_JS.name}")
    except Exception as e:
        print(f"[Sync Error] Failed to update {REACT_NEWS_DATA_JS}: {e}")


class DashboardHandler(BaseHTTPRequestHandler):
    def send_json(self, status_code: int, data: dict | list, extra_headers: dict | None = None, cache_control: str = "no-store"):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", cache_control)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def send_file(self, file_path: Path, cache_control: str = "public, max-age=3600"):
        ext = file_path.suffix.lower()
        content_type = MIME_MAP.get(ext) or mimetypes.guess_type(str(file_path))[0] or "application/octet-stream"
        try:
            with open(file_path, "rb") as f:
                data = f.read()
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", cache_control)
            self.end_headers()
            self.wfile.write(data)
        except Exception as e:
            self.send_error(500, f"Error reading file: {e}")

    def is_admin_authenticated(self) -> bool:
        cookie_header = self.headers.get("Cookie", "")
        if not cookie_header:
            return False
        try:
            cookie = SimpleCookie()
            cookie.load(cookie_header)
            morsel = cookie.get(SESSION_COOKIE_NAME)
            if not morsel:
                return False
            return verify_session_token(morsel.value)
        except Exception:
            return False

    def require_admin(self) -> bool:
        if not self.is_admin_authenticated():
            self.send_json(401, {"success": False, "error": "Pengesahan PIN diperlukan"})
            return False
        return True

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        query = urllib.parse.parse_qs(parsed.query)

        # Admin Review Dashboard (hidden route, no links from public website)
        if path in ("/admin", "/admin/"):
            if not TEMPLATE_FILE.exists():
                self.send_error(404, "Dashboard template not found")
                return
            self.send_file(TEMPLATE_FILE, cache_control="no-store")
            return

        # Public API: published articles for React website
        if path == "/api/published-news":
            published = load_json(PUBLISHED_FILE)
            self.send_json(200, {"articles": published})
            return

        # Admin session check
        if path == "/api/admin/session":
            self.send_json(200, {"authenticated": self.is_admin_authenticated()})
            return

        if path == "/api/stats":
            if not self.require_admin():
                return
            pending = load_json(PENDING_FILE)
            published = load_json(PUBLISHED_FILE)
            rejected = load_json(REJECTED_FILE)
            self.send_json(200, {
                "pending": len(pending),
                "published": len(published),
                "rejected": len(rejected),
            })
            return

        if path == "/api/articles":
            if not self.require_admin():
                return
            tab = query.get("tab", ["pending"])[0]
            search = query.get("search", [""])[0].lower().strip()
            publisher = query.get("publisher", [""])[0].strip()
            category = query.get("category", [""])[0].strip()

            if tab == "published":
                items = load_json(PUBLISHED_FILE)
            elif tab == "rejected":
                items = load_json(REJECTED_FILE)
            else:
                items = load_json(PENDING_FILE)

            # Get complete list of unique publishers for this tab before applying filters
            all_publishers = sorted(list({
                (item.get("publisher") or "").strip()
                for item in items
                if (item.get("publisher") or "").strip()
            }))

            # Apply filters
            filtered = []
            for item in items:
                # Search filter
                if search:
                    t = (item.get("title") or "").lower()
                    d = (item.get("description") or "").lower()
                    p = (item.get("publisher") or "").lower()
                    if search not in t and search not in d and search not in p:
                        continue

                # Publisher filter
                if publisher and publisher not in ("Semua", "All"):
                    if (item.get("publisher") or "").strip() != publisher:
                        continue

                # Category filter
                if category and category not in ("Semua", "All"):
                    if (item.get("category") or "").strip() != category:
                        continue

                filtered.append(item)

            self.send_json(200, {
                "tab": tab,
                "count": len(filtered),
                "articles": filtered,
                "publishers": all_publishers
            })
            return

        if path.startswith("/api/"):
            self.send_json(404, {"success": False, "error": f"Endpoint not found: {path}"})
            return

        # Serve static images from built dist or React public folder
        if path.startswith("/images/"):
            rel_path = urllib.parse.unquote(path.lstrip("/"))
            for base_dir in (REACT_DIST_DIR, REACT_PUBLIC_DIR):
                file_path = safe_resolve_under(base_dir, rel_path)
                if file_path and file_path.exists() and file_path.is_file():
                    self.send_file(file_path)
                    return
            self.send_error(404, "Image not found")
            return

        # Serve built React frontend assets and SPA routes
        rel_path = urllib.parse.unquote(path.lstrip("/"))
        if rel_path:
            asset_path = safe_resolve_under(REACT_DIST_DIR, rel_path)
            if asset_path and asset_path.exists() and asset_path.is_file():
                cache = "public, max-age=31536000, immutable" if rel_path.startswith("assets/") else "public, max-age=3600"
                self.send_file(asset_path, cache_control=cache)
                return

        dist_index = REACT_DIST_DIR / "index.html"
        if dist_index.exists():
            self.send_file(dist_index, cache_control="no-cache")
            return

        # Helpful fallback if Vite build hasn't been generated yet
        msg = (
            "<h1>TVET Explorer Frontend Build Not Found</h1>"
            "<p>Run <code>cd tvet-explorer &amp;&amp; npm run build</code> to generate <code>tvet-explorer/dist</code>, "
            "or open the admin dashboard at <a href='/admin'>/admin</a>.</p>"
        ).encode("utf-8")
        self.send_response(503)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(msg)))
        self.end_headers()
        self.wfile.write(msg)

    def do_POST(self):
        try:
            parsed = urllib.parse.urlparse(self.path)
            path = parsed.path

            content_len = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(content_len).decode("utf-8") if content_len > 0 else "{}"
            try:
                payload = json.loads(body)
                if not isinstance(payload, dict):
                    payload = {}
            except Exception:
                payload = {}

            if path == "/api/admin/login":
                submitted_pin = str(payload.get("pin", "")).strip()
                expected_pin = os.environ.get("ADMIN_PIN", ADMIN_PIN)
                if not submitted_pin or not hmac.compare_digest(submitted_pin, expected_pin):
                    self.send_json(401, {"success": False, "error": "PIN tidak sah. Sila cuba lagi."})
                    return

                token = create_session_token()
                is_https = self.headers.get("X-Forwarded-Proto", "").lower() == "https"
                secure_attr = "; Secure" if is_https else ""
                cookie_val = (
                    f"{SESSION_COOKIE_NAME}={token}; Path=/; HttpOnly; "
                    f"SameSite=Lax; Max-Age={SESSION_TTL_SECONDS}{secure_attr}"
                )
                self.send_json(200, {"success": True}, extra_headers={"Set-Cookie": cookie_val})
                return

            if path == "/api/admin/logout":
                is_https = self.headers.get("X-Forwarded-Proto", "").lower() == "https"
                secure_attr = "; Secure" if is_https else ""
                cookie_val = (
                    f"{SESSION_COOKIE_NAME}=; Path=/; HttpOnly; "
                    f"SameSite=Lax; Max-Age=0{secure_attr}"
                )
                self.send_json(200, {"success": True}, extra_headers={"Set-Cookie": cookie_val})
                return

            if not path.startswith("/api/"):
                self.send_error(404, "Endpoint not found")
                return

            if not self.require_admin():
                return

            if path == "/api/approve":
                art_id = payload.get("id")
                if art_id is None:
                    self.send_json(400, {"success": False, "error": "Missing article id"})
                    return

                pending = load_json(PENDING_FILE)
                published = load_json(PUBLISHED_FILE)

                # Find in pending
                target = None
                new_pending = []
                for art in pending:
                    if str(art.get("id")) == str(art_id):
                        target = art
                    else:
                        new_pending.append(art)

                if not target:
                    self.send_json(404, {"success": False, "error": f"Article #{art_id} not found in pending collection"})
                    return

                # Initialise missing or null edit data safely
                edits = payload.get("edits") or {}
                if not isinstance(edits, dict):
                    edits = {}

                for field in ["title", "description", "category", "publisher", "date", "image", "sourceUrl"]:
                    if field in edits and edits[field] is not None:
                        target[field] = str(edits[field]).strip()

                # Featured handling
                target["featured"] = bool(payload.get("featured", False))
                target["status"] = "approved"

                # If this is featured, unset featured on all others
                if target["featured"]:
                    for p in published:
                        p["featured"] = False

                # Add to published (avoid duplicates)
                published = [p for p in published if str(p.get("id")) != str(art_id)]
                published.insert(0, target)

                save_json(PENDING_FILE, new_pending)
                save_json(PUBLISHED_FILE, published)
                sync_to_react()

                self.send_json(200, {"success": True, "article": target})
                return

            if path == "/api/reject":
                art_id = payload.get("id")
                if art_id is None:
                    self.send_json(400, {"success": False, "error": "Missing article id"})
                    return

                pending = load_json(PENDING_FILE)
                rejected = load_json(REJECTED_FILE)

                target = None
                new_pending = []
                for art in pending:
                    if str(art.get("id")) == str(art_id):
                        target = art
                    else:
                        new_pending.append(art)

                if not target:
                    self.send_json(404, {"success": False, "error": f"Article #{art_id} not found in pending collection"})
                    return

                target["status"] = "rejected"
                target["rejectionReason"] = payload.get("reason") or "Manual rejection by reviewer"

                # Avoid duplicate in rejected
                rejected = [r for r in rejected if str(r.get("id")) != str(art_id)]
                rejected.insert(0, target)

                save_json(PENDING_FILE, new_pending)
                save_json(REJECTED_FILE, rejected)

                self.send_json(200, {"success": True, "article": target})
                return

            if path == "/api/set-featured":
                art_id = payload.get("id")
                if art_id is None:
                    self.send_json(400, {"success": False, "error": "Missing article id"})
                    return

                published = load_json(PUBLISHED_FILE)
                found = False
                for p in published:
                    if str(p.get("id")) == str(art_id):
                        p["featured"] = True
                        found = True
                    else:
                        p["featured"] = False

                if not found:
                    self.send_json(404, {"success": False, "error": f"Article #{art_id} not found in published collection"})
                    return

                save_json(PUBLISHED_FILE, published)
                sync_to_react()
                self.send_json(200, {"success": True, "featured_id": art_id})
                return

            if path == "/api/edit":
                art_id = payload.get("id")
                if art_id is None:
                    self.send_json(400, {"success": False, "error": "Missing article id"})
                    return

                tab = payload.get("tab", "pending")
                edits = payload.get("edits") or {}
                if not isinstance(edits, dict):
                    edits = {}

                target_file = PUBLISHED_FILE if tab == "published" else PENDING_FILE
                articles = load_json(target_file)

                target = None
                for art in articles:
                    if str(art.get("id")) == str(art_id):
                        target = art
                        for field in ["title", "description", "category", "publisher", "date", "image", "sourceUrl"]:
                            if field in edits and edits[field] is not None:
                                art[field] = str(edits[field]).strip()
                        break

                if not target:
                    self.send_json(404, {"success": False, "error": f"Article #{art_id} not found in {tab} collection"})
                    return

                save_json(target_file, articles)
                if tab == "published":
                    sync_to_react()

                self.send_json(200, {"success": True, "article": target})
                return

            if path == "/api/unpublish":
                art_id = payload.get("id")
                if art_id is None:
                    self.send_json(400, {"success": False, "error": "Missing article id"})
                    return

                published = load_json(PUBLISHED_FILE)
                pending = load_json(PENDING_FILE)

                target = None
                new_published = []
                for art in published:
                    if str(art.get("id")) == str(art_id):
                        target = art
                    else:
                        new_published.append(art)

                if not target:
                    self.send_json(404, {"success": False, "error": f"Article #{art_id} not found in published collection"})
                    return

                target["status"] = "pending"
                target["featured"] = False
                pending.insert(0, target)

                save_json(PUBLISHED_FILE, new_published)
                save_json(PENDING_FILE, pending)
                sync_to_react()

                self.send_json(200, {"success": True})
                return

            if path == "/api/run-scraper":
                if run_scraper is None:
                    self.send_json(500, {"success": False, "error": "Scraper module could not be imported"})
                    return
                try:
                    include_samples = payload.get("include_samples", True)
                    report = run_scraper(include_fixtures=include_samples)
                    self.send_json(200, {"success": True, "report": report})
                except Exception as e:
                    self.send_json(500, {"success": False, "error": str(e)})
                return

            self.send_json(404, {"success": False, "error": f"Endpoint not found: {path}"})

        except Exception as e:
            self.send_json(500, {"success": False, "error": f"Internal server error: {str(e)}"})


def start_server(port: int = 5000):
    seed_data_dir()
    is_cloud = bool(os.environ.get("RENDER") or os.environ.get("PORT"))
    host = os.environ.get("HOST") or ("0.0.0.0" if is_cloud else "127.0.0.1")
    server_address = (host, port)

    class ReusableServer(ThreadingHTTPServer):
        allow_reuse_address = is_cloud

    httpd = ReusableServer(server_address, DashboardHandler)
    print("\n" + "=" * 65)
    print(" TVET EXPLORER — UNIFIED WEBSITE & ADMIN DASHBOARD")
    print("=" * 65)
    print(f"[*] Public Website : http://localhost:{port}/")
    print(f"[*] Admin Dashboard: http://localhost:{port}/admin")
    print(f"[*] Data Directory : {DATA_DIR}")
    print("[*] Press Ctrl+C to stop the server.")
    print("=" * 65 + "\n")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n[*] Server stopped.")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            pass
    start_server(port)


"""
TVET News Review Dashboard Server.
Zero-dependency, standalone local dashboard for reviewing, editing, approving,
and rejecting scraped TVET articles.

Runs on http://localhost:5000 (or specified port).
Automatically syncs approved articles to TVET Explorer's React frontend.
"""

import sys
import os
import json
import urllib.parse
from http.server import HTTPServer, BaseHTTPRequestHandler
from pathlib import Path

# Paths
REVIEW_DIR = Path(__file__).resolve().parent
SCRAPER_DIR = REVIEW_DIR.parent
DATA_DIR = SCRAPER_DIR / "data"
REACT_DATA_DIR = SCRAPER_DIR.parent / "tvet-explorer" / "src" / "data"
REACT_PUBLIC_DIR = SCRAPER_DIR.parent / "tvet-explorer" / "public"

PENDING_FILE = DATA_DIR / "pendingNews.json"
PUBLISHED_FILE = DATA_DIR / "publishedNews.json"
REJECTED_FILE = DATA_DIR / "rejectedNews.json"

REACT_PUBLISHED_JSON = REACT_DATA_DIR / "publishedNews.json"
REACT_NEWS_DATA_JS = REACT_DATA_DIR / "newsData.js"

TEMPLATE_FILE = REVIEW_DIR / "templates" / "index.html"

# Add scraper dir to path for on-demand scraping
sys.path.insert(0, str(SCRAPER_DIR))
try:
    from scraper import run_scraper
except ImportError:
    run_scraper = None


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
    def send_json(self, status_code: int, data: dict | list):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(body)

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

        if path == "/" or path == "/index.html":
            if not TEMPLATE_FILE.exists():
                self.send_error(404, "Dashboard template not found")
                return
            with open(TEMPLATE_FILE, "r", encoding="utf-8") as f:
                content = f.read().encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(content)))
            self.end_headers()
            self.wfile.write(content)
            return

        # Serve static images from React public folder
        if path.startswith("/images/"):
            rel_path = path.lstrip("/")
            file_path = REACT_PUBLIC_DIR / rel_path
            if file_path.exists() and file_path.is_file():
                ext = file_path.suffix.lower()
                mime_map = {
                    ".svg": "image/svg+xml",
                    ".jpg": "image/jpeg",
                    ".jpeg": "image/jpeg",
                    ".png": "image/png",
                    ".webp": "image/webp",
                    ".gif": "image/gif",
                }
                content_type = mime_map.get(ext, "application/octet-stream")
                try:
                    with open(file_path, "rb") as f:
                        data = f.read()
                    self.send_response(200)
                    self.send_header("Content-Type", content_type)
                    self.send_header("Content-Length", str(len(data)))
                    self.send_header("Cache-Control", "public, max-age=3600")
                    self.end_headers()
                    self.wfile.write(data)
                    return
                except Exception as e:
                    self.send_error(500, f"Error reading file: {e}")
                    return
            else:
                self.send_error(404, "Image not found")
                return

        if path == "/api/stats":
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
        else:
            self.send_error(404, "Endpoint not found")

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
    server_address = ("127.0.0.1", port)
    httpd = HTTPServer(server_address, DashboardHandler)
    print("\n" + "=" * 65)
    print(" TVET EXPLORER — NEWS REVIEW DASHBOARD")
    print("=" * 65)
    print(f"[*] Dashboard URL : http://localhost:{port}")
    print("[*] Status        : Ready for manual review and approval")
    print("[*] Press Ctrl+C to stop the dashboard server.")
    print("=" * 65 + "\n")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n[*] Dashboard server stopped.")


if __name__ == "__main__":
    port = 5000
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            pass
    start_server(port)


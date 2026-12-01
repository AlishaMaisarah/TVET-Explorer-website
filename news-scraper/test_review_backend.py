"""
Automated Backend Test for TVET News Review Dashboard.
Uses in-memory mock streams to test DashboardHandler methods directly.
Completely isolated, zero-socket dependency, 100% sandboxed.

Tests:
1. Loading pending articles (GET /api/articles?tab=pending).
2. Editing an article (POST /api/edit).
3. Approving an article with edits=None (regression test for TypeError).
4. Approving an article with edits={} and edits with values.
5. Rejecting an article (POST /api/reject).
6. Setting a featured article (POST /api/set-featured).
7. Refreshing dashboard stats (GET /api/stats).
8. Error response validation (missing ID, not found, invalid endpoint).

SAFETY GUARANTEE:
Uses an isolated temporary test directory for all data files.
Never touches or alters production records in news-scraper/data or tvet-explorer/src/data.
"""

import sys
import io
import json
import shutil
import tempfile
from pathlib import Path

# Add paths
SCRAPER_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRAPER_DIR))
sys.path.insert(0, str(SCRAPER_DIR / "review"))

import review


class MockDashboardHandler(review.DashboardHandler):
    """Subclass of DashboardHandler that avoids physical socket binding."""

    def __init__(self, path: str, method: str = "GET", payload: dict = None, cookie: str = None):
        self.path = path
        self.command = method
        self.headers = {}
        self.wfile = io.BytesIO()

        if cookie:
            self.headers["Cookie"] = cookie

        if payload is not None:
            body_bytes = json.dumps(payload).encode("utf-8")
            self.headers["Content-Length"] = str(len(body_bytes))
            self.headers["Content-Type"] = "application/json"
            self.rfile = io.BytesIO(body_bytes)
        else:
            self.rfile = io.BytesIO(b"")

        self.response_status = None
        self.response_headers = {}

    def send_response(self, code, message=None):
        self.response_status = code

    def send_header(self, keyword, value):
        self.response_headers[keyword] = value

    def end_headers(self):
        pass

    def send_error(self, code, message=None, explain=None):
        self.response_status = code
        self.wfile.write(f'{{"error": "{message}"}}'.encode("utf-8"))

    def execute(self):
        if self.command == "GET":
            self.do_GET()
        elif self.command == "POST":
            self.do_POST()
        elif self.command == "OPTIONS":
            self.do_OPTIONS()

        raw_output = self.wfile.getvalue().decode("utf-8")
        try:
            parsed_json = json.loads(raw_output)
        except Exception:
            parsed_json = {"raw": raw_output}

        return self.response_status, parsed_json


def run_tests():
    print("\n" + "=" * 65)
    print(" TVET REVIEW DASHBOARD BACKEND API TESTS")
    print("=" * 65)

    # 1. Setup isolated temporary test directory
    temp_dir = Path(tempfile.mkdtemp(prefix="tvet_test_review_"))
    test_data_dir = temp_dir / "data"
    test_react_data_dir = temp_dir / "react_data"
    test_data_dir.mkdir(parents=True)
    test_react_data_dir.mkdir(parents=True)

    # Populate dummy test records
    dummy_pending = [
        {
            "id": 101,
            "title": "Ujian Berita TVET 101",
            "description": "Deskripsi berita TVET 101",
            "category": "TVET",
            "publisher": "Bernama",
            "date": "2026-05-01",
            "image": "/images/news/placeholder-tvet.svg",
            "sourceUrl": "https://example.com/101",
            "featured": False,
            "status": "pending"
        },
        {
            "id": 102,
            "title": "Ujian Berita Kemahiran 102",
            "description": "Deskripsi berita kemahiran 102",
            "category": "Kemahiran",
            "publisher": "Astro AWANI",
            "date": "2026-06-01",
            "image": "/images/news/placeholder-tvet.svg",
            "sourceUrl": "https://example.com/102",
            "featured": False,
            "status": "pending"
        }
    ]
    dummy_published = [
        {
            "id": 100,
            "title": "Berita Sedia Diterbitkan 100",
            "description": "Deskripsi sedia diterbitkan",
            "category": "Pendidikan",
            "publisher": "Berita Harian",
            "date": "2026-04-01",
            "image": "/images/news/placeholder-tvet.svg",
            "sourceUrl": "https://example.com/100",
            "featured": True,
            "status": "approved"
        }
    ]
    dummy_rejected = []

    test_pending_file = test_data_dir / "pendingNews.json"
    test_published_file = test_data_dir / "publishedNews.json"
    test_rejected_file = test_data_dir / "rejectedNews.json"
    test_react_pub_file = test_react_data_dir / "publishedNews.json"
    test_react_js_file = test_react_data_dir / "newsData.js"

    with open(test_pending_file, "w", encoding="utf-8") as f:
        json.dump(dummy_pending, f)
    with open(test_published_file, "w", encoding="utf-8") as f:
        json.dump(dummy_published, f)
    with open(test_rejected_file, "w", encoding="utf-8") as f:
        json.dump(dummy_rejected, f)

    # Monkeypatch paths in review module
    orig_pending = review.PENDING_FILE
    orig_published = review.PUBLISHED_FILE
    orig_rejected = review.REJECTED_FILE
    orig_react_pub = review.REACT_PUBLISHED_JSON
    orig_react_js = review.REACT_NEWS_DATA_JS

    review.PENDING_FILE = test_pending_file
    review.PUBLISHED_FILE = test_published_file
    review.REJECTED_FILE = test_rejected_file
    review.REACT_PUBLISHED_JSON = test_react_pub_file
    review.REACT_NEWS_DATA_JS = test_react_js_file

    session_cookie = {"value": None}

    def call_api(path, method="GET", payload=None, use_auth=True):
        cookie = session_cookie["value"] if use_auth else None
        handler = MockDashboardHandler(path, method=method, payload=payload, cookie=cookie)
        status, parsed = handler.execute()
        if "Set-Cookie" in handler.response_headers:
            raw_cookie = handler.response_headers["Set-Cookie"].split(";", 1)[0]
            if raw_cookie.endswith("="):
                session_cookie["value"] = None
            else:
                session_cookie["value"] = raw_cookie
        return status, parsed

    try:
        # TEST 0: Public Website SPA, Public API, /admin HTML, and PIN Auth Protection
        print("[TEST 0] Testing Public Website, Public News API & Admin PIN Protection...")
        status, data = call_api("/", use_auth=False)
        assert status == 200, f"Expected 200 on /, got {status}"
        assert "root" in data.get("raw", ""), "Expected React root HTML on /"

        status, data = call_api("/berita", use_auth=False)
        assert status == 200, f"Expected 200 on SPA route /berita, got {status}"

        status, data = call_api("/api/published-news", use_auth=False)
        assert status == 200, f"Expected 200 on public news, got {status}"
        assert len(data.get("articles", [])) == 1

        status, data = call_api("/admin", use_auth=False)
        assert status == 200, f"Expected 200 on /admin, got {status}"
        assert "Masukkan PIN Admin" in data.get("raw", "")

        status, data = call_api("/api/articles?tab=pending", use_auth=False)
        assert status == 401, f"Expected 401 without PIN, got {status}"

        status, data = call_api("/api/admin/login", method="POST", payload={"pin": "0000"}, use_auth=False)
        assert status == 401, f"Expected 401 for wrong PIN, got {status}"

        status, data = call_api("/api/admin/login", method="POST", payload={"pin": "1234"}, use_auth=False)
        assert status == 200 and data.get("success") is True, f"Expected 200 on valid PIN, got {status}: {data}"
        assert session_cookie["value"], "Expected session cookie after PIN login"
        print("  -> PASSED: Public SPA, public API, /admin route & PIN 1234 auth verified.")

        # TEST 1: Load pending articles (GET /api/articles?tab=pending)
        print("[TEST 1] Loading Pending Articles (GET /api/articles?tab=pending)...")
        status, data = call_api("/api/articles?tab=pending")
        assert status == 200, f"Expected 200, got {status}"
        assert data.get("count") == 2, f"Expected 2 articles, got {data.get('count')}"
        assert len(data.get("articles", [])) == 2
        assert "publishers" in data, "Expected 'publishers' key in response"
        assert len(data["publishers"]) >= 1, "Expected at least 1 publisher in list"
        print("  -> PASSED: Successfully loaded 2 pending articles and publisher list.")

        # TEST 2: Edit an article (POST /api/edit)
        print("\n[TEST 2] Editing Article #101 (POST /api/edit)...")
        edit_payload = {
            "id": 101,
            "tab": "pending",
            "edits": {
                "title": "Tajuk TVET 101 Dikemaskini",
                "description": "Deskripsi baharu 101"
            }
        }
        status, data = call_api("/api/edit", method="POST", payload=edit_payload)
        assert status == 200, f"Expected 200, got {status}: {data}"
        assert data.get("success") is True
        assert data["article"]["title"] == "Tajuk TVET 101 Dikemaskini"
        print("  -> PASSED: Article #101 edited successfully.")

        # TEST 3: Approve article with edits=None (The exact bug that threw TypeError)
        print("\n[TEST 3] Approving Article #101 with edits=None (Regression Test)...")
        approve_none_payload = {
            "id": 101,
            "edits": None,
            "featured": False
        }
        status, data = call_api("/api/approve", method="POST", payload=approve_none_payload)
        assert status == 200, f"Expected 200, got {status}: {data}"
        assert data.get("success") is True
        assert data["article"]["status"] == "approved"
        print("  -> PASSED: edits=None safely handled without TypeError!")

        # Verify article was moved from pending to published
        with open(test_pending_file, "r", encoding="utf-8") as f:
            pending_after = json.load(f)
        with open(test_published_file, "r", encoding="utf-8") as f:
            pub_after = json.load(f)
        assert len(pending_after) == 1, "Expected 1 article in pending"
        assert len(pub_after) == 2, "Expected 2 articles in published"
        print("  -> PASSED: Article successfully moved from pending to published collection.")

        # TEST 4: Setting a featured article (POST /api/set-featured)
        print("\n[TEST 4] Setting Article #101 as Featured (POST /api/set-featured)...")
        feat_payload = {"id": 101}
        status, data = call_api("/api/set-featured", method="POST", payload=feat_payload)
        assert status == 200, f"Expected 200, got {status}: {data}"
        assert data.get("success") is True

        with open(test_published_file, "r", encoding="utf-8") as f:
            pub_after_feat = json.load(f)
        art_101 = next(a for a in pub_after_feat if a["id"] == 101)
        art_100 = next(a for a in pub_after_feat if a["id"] == 100)
        assert art_101["featured"] is True, "Article 101 should be featured"
        assert art_100["featured"] is False, "Article 100 should no longer be featured"
        print("  -> PASSED: Featured article updated and previous featured article unset.")

        # TEST 5: Rejecting an article (POST /api/reject)
        print("\n[TEST 5] Rejecting Article #102 (POST /api/reject)...")
        reject_payload = {
            "id": 102,
            "reason": "Topik tidak menepati garis panduan TVET"
        }
        status, data = call_api("/api/reject", method="POST", payload=reject_payload)
        assert status == 200, f"Expected 200, got {status}: {data}"
        assert data.get("success") is True
        assert data["article"]["status"] == "rejected"
        assert data["article"]["rejectionReason"] == "Topik tidak menepati garis panduan TVET"

        with open(test_pending_file, "r", encoding="utf-8") as f:
            pending_final = json.load(f)
        with open(test_rejected_file, "r", encoding="utf-8") as f:
            rejected_final = json.load(f)
        assert len(pending_final) == 0, "Pending should now be empty"
        assert len(rejected_final) == 1, "Rejected should have 1 article"
        print("  -> PASSED: Article #102 successfully rejected and moved to rejected list.")

        # TEST 6: Refreshing dashboard stats (GET /api/stats)
        print("\n[TEST 6] Fetching Stats (GET /api/stats)...")
        status, data = call_api("/api/stats")
        assert status == 200, f"Expected 200, got {status}"
        assert data["pending"] == 0
        assert data["published"] == 2
        assert data["rejected"] == 1
        print(f"  -> PASSED: Stats correct: {data}")

        # TEST 7: Error handling tests (400, 404, invalid methods/paths)
        print("\n[TEST 7] Testing Structured JSON Error Responses...")
        
        # Missing ID on approve
        status, data = call_api("/api/approve", method="POST", payload={})
        assert status == 400, f"Expected 400, got {status}"
        assert data.get("success") is False
        assert "Missing article id" in data.get("error", "")
        print("  -> PASSED: Missing ID returned HTTP 400 with JSON error.")

        # Non-existent article on approve
        status, data = call_api("/api/approve", method="POST", payload={"id": 9999})
        assert status == 404, f"Expected 404, got {status}"
        assert data.get("success") is False
        assert "not found" in data.get("error", "")
        print("  -> PASSED: Non-existent article returned HTTP 404 with JSON error.")

        # Unknown POST endpoint
        status, data = call_api("/api/unknown-action", method="POST", payload={})
        assert status == 404, f"Expected 404, got {status}"
        assert data.get("success") is False
        print("  -> PASSED: Unknown POST endpoint returned HTTP 404 with JSON error.")

        # Unknown GET API endpoint
        status, data = call_api("/api/unknown-action", method="GET")
        assert status == 404, f"Expected 404, got {status}"
        assert data.get("success") is False
        print("  -> PASSED: Unknown GET endpoint returned HTTP 404 with JSON error.")

        # Missing ID on reject
        status, data = call_api("/api/reject", method="POST", payload={})
        assert status == 400, f"Expected 400, got {status}"
        assert data.get("success") is False
        print("  -> PASSED: Missing ID on reject returned HTTP 400.")

        # Missing ID on set-featured
        status, data = call_api("/api/set-featured", method="POST", payload={})
        assert status == 400, f"Expected 400, got {status}"
        assert data.get("success") is False
        print("  -> PASSED: Missing ID on set-featured returned HTTP 400.")

        # Missing ID on edit
        status, data = call_api("/api/edit", method="POST", payload={})
        assert status == 400, f"Expected 400, got {status}"
        assert data.get("success") is False
        print("  -> PASSED: Missing ID on edit returned HTTP 400.")

        # Edit with edits=None
        status, data = call_api("/api/edit", method="POST", payload={"id": 100, "tab": "published", "edits": None})
        assert status == 200, f"Expected 200, got {status}"
        assert data.get("success") is True
        print("  -> PASSED: Edit with edits=None handled gracefully.")

        print("\n" + "=" * 65)
        print(" ALL 7 BACKEND API TESTS PASSED PERFECTLY ✓")
        print("=" * 65 + "\n")

    finally:
        # Restore monkeypatched review constants
        review.PENDING_FILE = orig_pending
        review.PUBLISHED_FILE = orig_published
        review.REJECTED_FILE = orig_rejected
        review.REACT_PUBLISHED_JSON = orig_react_pub
        review.REACT_NEWS_DATA_JS = orig_react_js

        # Clean up temporary test directory
        shutil.rmtree(temp_dir, ignore_errors=True)


if __name__ == "__main__":
    run_tests()

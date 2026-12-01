"""
Comprehensive Integration Test for TVET News Scraper & Review Workflow.
Tests:
1. Ingestion and pending storage.
2. Duplicate detection on identical candidates.
3. Outdated date filtering (< 2025).
4. Manual approval + sync to React newsData.js.
5. Rejection + rejection storage.
6. Featured article management.
"""

import sys
import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BASE_DIR))
sys.path.insert(0, str(BASE_DIR / "review"))

import scraper
import duplicate_checker
import processor
import review

DATA_DIR = BASE_DIR / "data"


def test_workflow():
    print("\n[TEST] 1. Initial State Check")
    pending = scraper.load_json(scraper.PENDING_FILE)
    published = scraper.load_json(scraper.PUBLISHED_FILE)
    rejected = scraper.load_json(scraper.REJECTED_FILE)
    print(f"       Published: {len(published)} | Pending: {len(pending)} | Rejected: {len(rejected)}")
    assert len(published) >= 8, "Expected at least 8 published articles"

    print("\n[TEST] 2. Duplicate Detection Unit Test")
    checker = duplicate_checker.DuplicateChecker(published + pending)
    # Test identical title
    test_cand = {
        "title": published[0]["title"],
        "sourceUrl": "https://different-url.com/something",
        "date": "2025-06-01"
    }
    is_dup, reason = checker.check(test_cand)
    assert is_dup, "Expected identical title to be flagged as duplicate"
    print(f"       [PASSED] Duplicate flagged: {reason}")

    # Test date older than 2025
    valid_2024, reason_2024 = duplicate_checker.is_valid_date("2024-11-20")
    assert not valid_2024, "Expected 2024 date to be invalid (< 2025)"
    print(f"       [PASSED] Pre-2025 date correctly rejected: {reason_2024}")

    valid_2025, reason_2025 = duplicate_checker.is_valid_date("2025-05-15")
    assert valid_2025, "Expected 2025 date to be valid"
    print(f"       [PASSED] 2025 date approved: {reason_2025}")

    print("\n[TEST] 3. Approval Workflow Simulation")
    # Take first pending article if available
    if pending:
        target_art = pending[0]
        target_id = target_art["id"]
        print(f"       Testing approval on article #{target_id}: '{target_art['title']}'")

        # Simulate approval via review logic
        # 1. Remove from pending, add to published
        new_pending = [a for a in pending if a["id"] != target_id]
        target_art["status"] = "approved"
        target_art["featured"] = True  # test setting featured

        # Unset featured on others
        for p in published:
            p["featured"] = False

        new_published = [target_art] + [p for p in published if p["id"] != target_id]

        scraper.save_json(scraper.PENDING_FILE, new_pending)
        scraper.save_json(scraper.PUBLISHED_FILE, new_published)
        review.sync_to_react()

        # Verify in published
        reloaded_pub = scraper.load_json(scraper.PUBLISHED_FILE)
        assert any(a["id"] == target_id for a in reloaded_pub), "Approved article not found in published"
        featured_matches = [a for a in reloaded_pub if a.get("featured")]
        assert len(featured_matches) == 1 and featured_matches[0]["id"] == target_id, "Featured flag mismatch"
        print("       [PASSED] Article moved to published and set as featured.")

        # Verify React file was synced
        with open(review.REACT_NEWS_DATA_JS, "r", encoding="utf-8") as f:
            js_text = f.read()
        assert str(target_id) in js_text, "Article ID missing from React newsData.js"
        print(f"       [PASSED] newsData.js successfully verified with #{target_id}.")

    print("\n[TEST] 4. Rejection Workflow Simulation")
    pending = scraper.load_json(scraper.PENDING_FILE)
    if pending:
        rej_target = pending[0]
        rej_id = rej_target["id"]
        print(f"       Testing rejection on article #{rej_id}: '{rej_target['title']}'")

        new_pending = [a for a in pending if a["id"] != rej_id]
        rej_target["status"] = "rejected"
        rej_target["rejectionReason"] = "Ujian penolakan automatik"
        new_rejected = [rej_target] + rejected

        scraper.save_json(scraper.PENDING_FILE, new_pending)
        scraper.save_json(scraper.REJECTED_FILE, new_rejected)

        reloaded_rej = scraper.load_json(scraper.REJECTED_FILE)
        assert any(a["id"] == rej_id for a in reloaded_rej), "Rejected article not found in rejected collection"
        print("       [PASSED] Article moved to rejected collection.")

    print("\n[TEST] 5. Duplicate Prevention after Approval/Rejection")
    # Verify that the approved article is prevented from being re-scraped
    checker_after = duplicate_checker.DuplicateChecker(
        scraper.load_json(scraper.PUBLISHED_FILE) +
        scraper.load_json(scraper.PENDING_FILE) +
        scraper.load_json(scraper.REJECTED_FILE)
    )
    is_dup2, reason2 = checker_after.check(target_art)
    assert is_dup2, "Approved article should be flagged as duplicate on subsequent scrape"
    print(f"       [PASSED] Approved article correctly flagged as duplicate: {reason2}")

    print("\n" + "=" * 50)
    print(" ALL WORKFLOW & INTEGRATION TESTS PASSED ✓")
    print("=" * 50 + "\n")


if __name__ == "__main__":
    test_workflow()


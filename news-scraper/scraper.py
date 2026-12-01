"""
Main News Scraper Script for TVET Explorer.
Orchestrates collection, duplicate detection, processing, and pending storage.

Usage:
    python scraper.py            # Standard collection from public feeds
    python scraper.py --sample   # Include verified sample 2025/2026 test articles
    python scraper.py --stats    # View current queue counts
    python scraper.py --no-images # Skip image downloading (faster, offline)
"""

import sys
import os
import json
import logging
from pathlib import Path

# Add script directory to sys.path
SCRIPT_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPT_DIR))

from sources import fetch_all_sources
from duplicate_checker import DuplicateChecker, is_valid_date
from processor import process_article

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="[%(levelname)s] %(message)s"
)
logger = logging.getLogger("tvet-scraper")

DATA_DIR = Path(os.environ.get("TVET_DATA_DIR", str(SCRIPT_DIR / "data")))
PENDING_FILE = DATA_DIR / "pendingNews.json"
PUBLISHED_FILE = DATA_DIR / "publishedNews.json"
REJECTED_FILE = DATA_DIR / "rejectedNews.json"


def load_json(filepath: Path) -> list[dict]:
    """Load JSON list from file; return empty list if missing or invalid."""
    if not filepath.exists():
        return []
    try:
        with open(filepath, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else []
    except Exception as e:
        print(f"[Warning] Could not load {filepath.name}: {e}")
        return []


def save_json(filepath: Path, data: list[dict]):
    """Safely write JSON with UTF-8 formatting and indentation."""
    filepath.parent.mkdir(parents=True, exist_ok=True)
    temp_file = filepath.with_suffix(".tmp")
    with open(temp_file, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    temp_file.replace(filepath)


def get_next_id(all_articles: list[dict]) -> int:
    """Determine highest existing numeric ID and return next sequential ID."""
    max_id = 0
    for art in all_articles:
        try:
            art_id = int(art.get("id", 0))
            if art_id > max_id:
                max_id = art_id
        except (ValueError, TypeError):
            continue
    return max_id + 1


def run_scraper(include_fixtures: bool = False, download_images: bool = True) -> dict:
    """
    Execute news scraping pipeline:
    1. Load pending, published, and rejected collections.
    2. Fetch candidate articles from sources.
    3. Filter out duplicates and dates before 2025.
    4. Save eligible articles to pendingNews.json.
    5. Return summary report.
    """
    print("\n" + "=" * 60)
    print(" TVET EXPLORER — NEWS SCRAPER & INGESTION")
    print("=" * 60)

    # 1. Load existing collections
    pending = load_json(PENDING_FILE)
    published = load_json(PUBLISHED_FILE)
    rejected = load_json(REJECTED_FILE)

    all_known = published + pending + rejected
    checker = DuplicateChecker(all_known)
    next_id = get_next_id(all_known)

    print(f"[*] Existing database: {len(published)} published | {len(pending)} pending | {len(rejected)} rejected")

    # 2. Fetch from sources
    print("[*] Contacting public feeds and sources...")
    raw_candidates = fetch_all_sources(include_fixtures=include_fixtures)
    print(f"[*] Retrieved {len(raw_candidates)} candidate articles.")

    # 3. Process candidates
    newly_added = []
    duplicate_count = 0
    outdated_count = 0
    no_date_count = 0
    images_found = 0
    images_missing = 0

    for cand in raw_candidates:
        # Check date (strictly 2025 to present)
        date_str = cand.get("date", "")
        valid_date, date_reason = is_valid_date(date_str, min_year=2025)
        if not valid_date:
            outdated_count += 1
            logger.debug(f"  Rejected (date): {cand.get('title', '')[:50]} — {date_reason}")
            continue
        if "No date" in date_reason or "could not be" in date_reason:
            no_date_count += 1

        # Check duplicate
        is_dup, dup_reason = checker.check(cand)
        if is_dup:
            duplicate_count += 1
            logger.debug(f"  Duplicate: {cand.get('title', '')[:50]} — {dup_reason}")
            continue

        # Process and assign ID
        processed = process_article(cand, next_id=next_id, download_images=download_images)
        newly_added.append(processed)
        checker.add(processed)
        next_id += 1

        # Track image stats
        if processed.get("image") and not processed["image"].endswith("placeholder-tvet.svg"):
            images_found += 1
        else:
            images_missing += 1

    # 4. Save to pending collection
    if newly_added:
        pending.extend(newly_added)
        save_json(PENDING_FILE, pending)

    # 5. Summary
    report = {
        "candidates_found": len(raw_candidates),
        "newly_added_pending": len(newly_added),
        "duplicates_skipped": duplicate_count,
        "outdated_skipped": outdated_count,
        "no_date_articles": no_date_count,
        "images_found": images_found,
        "images_missing": images_missing,
        "total_pending_now": len(pending),
        "total_published_now": len(published),
    }

    print("\n--- SCRAPING SUMMARY REPORT ---")
    print(f"Candidates Examined : {report['candidates_found']}")
    print(f"Duplicates Skipped  : {report['duplicates_skipped']}")
    print(f"Outdated (<2025)    : {report['outdated_skipped']}")
    print(f"No Date (review)    : {report['no_date_articles']}")
    print(f"Added to Pending    : {report['newly_added_pending']}")
    print(f"  With Images       : {report['images_found']}")
    print(f"  Without Images    : {report['images_missing']}")
    print(f"Pending for Review  : {report['total_pending_now']}")
    print(f"Published on Site   : {report['total_published_now']}")
    print("=" * 60)
    print("NOTE: Newly collected articles are stored as PENDING.")
    print("Run the Review Dashboard to review, edit, and approve them:")
    print("    python review/review.py")
    print("=" * 60 + "\n")

    return report


if __name__ == "__main__":
    include_samples = "--sample" in sys.argv
    skip_images = "--no-images" in sys.argv

    if "--stats" in sys.argv:
        p = len(load_json(PENDING_FILE))
        pub = len(load_json(PUBLISHED_FILE))
        r = len(load_json(REJECTED_FILE))
        print(f"\nTVET News Queue Status:\n- Pending   : {p}\n- Published : {pub}\n- Rejected  : {r}\n")
    else:
        run_scraper(include_fixtures=include_samples, download_images=not skip_images)

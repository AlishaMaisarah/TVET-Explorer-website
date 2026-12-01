"""
Duplicate Detection and Filtering Module for TVET News Scraper.
Checks for:
1. Exact or normalized URL match across pending, published, and rejected collections.
2. Normalized title match or high textual similarity (>= 85%).
3. Date filtering: restricts collection strictly to articles from 2025 to the current year.
"""

import re
import difflib
from urllib.parse import urlparse, parse_qs, urlencode, urlunparse
from datetime import datetime


def normalize_url(url: str) -> str:
    """Strip tracking query parameters, fragments, protocol differences, and trailing slashes."""
    if not url:
        return ""
    try:
        parsed = urlparse(url.strip())
        # Filter out common marketing/tracking parameters
        query = parse_qs(parsed.query)
        cleaned_query = {
            k: v for k, v in query.items()
            if not k.startswith("utm_") and k not in {"fbclid", "gclid", "ref", "source"}
        }
        encoded_query = urlencode(cleaned_query, doseq=True)
        # Normalize path
        path = parsed.path.rstrip("/")
        normalized = urlunparse((
            "",  # strip scheme for protocol-agnostic comparison
            parsed.netloc.lower().replace("www.", ""),
            path,
            "",
            encoded_query,
            ""
        ))
        return normalized
    except Exception:
        return url.strip().lower()


def normalize_title(title: str) -> str:
    """Normalize title for fuzzy comparison: lowercase, remove special characters, collapse whitespace."""
    if not title:
        return ""
    # Remove non-alphanumeric characters (keep basic spaces)
    text = re.sub(r"[^\w\s]", " ", title.lower(), flags=re.UNICODE)
    return " ".join(text.split())


def calculate_similarity(t1: str, t2: str) -> float:
    """Return similarity ratio between two normalized titles."""
    norm1 = normalize_title(t1)
    norm2 = normalize_title(t2)
    if not norm1 or not norm2:
        return 0.0
    if norm1 == norm2:
        return 1.0
    return difflib.SequenceMatcher(None, norm1, norm2).ratio()


def is_valid_date(date_str: str, min_year: int = 2025) -> tuple[bool, str]:
    """
    Validate that article publication date is from min_year (2025) to current year.
    If no date is present or cannot be parsed, allow it with a warning unless explicitly outdated.
    """
    if not date_str or not date_str.strip():
        # Missing date: allowed, will be reviewed manually
        return True, "No date provided (requires review)"
    
    clean_date = date_str.strip()

    # Try common formats
    formats = [
        "%Y-%m-%d",
        "%d/%m/%Y",
        "%d-%m-%Y",
        "%Y/%m/%d",
        "%B %d, %Y",
        "%d %B %Y",
        "%Y-%m-%dT%H:%M:%SZ",
        "%Y-%m-%dT%H:%M:%S%z",
        "%a, %d %b %Y %H:%M:%S %z",
        "%a, %d %b %Y %H:%M:%S GMT",
    ]

    parsed_year = None
    for fmt in formats:
        try:
            dt = datetime.strptime(clean_date.split("+")[0].strip(), fmt)
            parsed_year = dt.year
            break
        except Exception:
            continue

    if parsed_year is None:
        # Try extracting 4-digit year via regex
        match = re.search(r"\b(20\d\d)\b", clean_date)
        if match:
            parsed_year = int(match.group(1))

    if parsed_year is not None:
        if parsed_year < min_year:
            return False, f"Article year ({parsed_year}) is prior to {min_year}"
        current_year = datetime.now().year + 1  # allow current / next edge
        if parsed_year > current_year:
            return False, f"Article year ({parsed_year}) is in the future"
        return True, "Date is within valid range (2025-present)"

    return True, "Date could not be strictly parsed; allowed for manual review"


class DuplicateChecker:
    """Maintains indexed records from pending, published, and rejected collections."""

    def __init__(self, existing_articles: list[dict]):
        self.known_urls = set()
        self.known_titles = []  # list of tuples (title_norm, original_title, id)

        for art in existing_articles:
            self._register(art)

    def _register(self, article: dict):
        url = article.get("sourceUrl") or article.get("url") or ""
        norm_u = normalize_url(url)
        if norm_u:
            self.known_urls.add(norm_u)

        title = article.get("title") or ""
        norm_t = normalize_title(title)
        if norm_t:
            self.known_titles.append((norm_t, title, article.get("id")))

    def check(self, candidate: dict) -> tuple[bool, str]:
        """
        Check if candidate is a duplicate.
        Returns: (is_duplicate: bool, reason: str)
        """
        # 1. URL check
        cand_url = candidate.get("sourceUrl") or candidate.get("url") or ""
        norm_cand_url = normalize_url(cand_url)
        if norm_cand_url and norm_cand_url in self.known_urls:
            return True, f"Duplicate URL matches existing article: {cand_url}"

        # 2. Title similarity check
        cand_title = candidate.get("title") or ""
        cand_norm_title = normalize_title(cand_title)
        if not cand_norm_title:
            return True, "Article has empty title"

        for norm_t, orig_title, art_id in self.known_titles:
            sim = calculate_similarity(cand_norm_title, norm_t)
            if sim >= 0.85:
                return True, f"Title similarity ({sim:.0%}) too close to article #{art_id}: '{orig_title}'"

        return False, "Unique article"

    def add(self, article: dict):
        """Register newly approved/pending article into local cache."""
        self._register(article)


"""
Article Processor Module.
Sanitizes raw scraped data, assigns TVET categories, validates fields,
structures articles to match the TVET Explorer data contract,
and handles image extraction and downloading.
"""

import re
import os
import html
import hashlib
import logging
from datetime import datetime
from pathlib import Path
from urllib.parse import urljoin, urlparse

logger = logging.getLogger("tvet-processor")

# Image download directory (inside the React public folder)
IMAGE_DIR = Path(__file__).resolve().parent.parent / "tvet-explorer" / "public" / "images" / "news"

VALID_CATEGORIES = ["TVET", "Kemahiran", "Pendidikan", "Kerjaya"]

# Keyword mappings for automated categorization
CATEGORY_KEYWORDS = {
    "Kemahiran": [
        "kemahiran", "skm", "dkm", "dlkm", "latihan kemahiran", "bengkel",
        "pensijilan kemahiran", "tangan", "praktikal", "kemahiran digital", "upskilling", "reskilling"
    ],
    "Pendidikan": [
        "kolej vokasional", "sekolah", "pelajar", "pt3", "spm", "universiti",
        "politeknik", "pendidikan", "kurikulum", "pengambilan", "svm", "dvm", "institusi", "guru"
    ],
    "Kerjaya": [
        "kerjaya", "pekerjaan", "peluang kerja", "gaji", "majikan", "graduan",
        "usahawan", "tenaga kerja", "pasaran kerja", "industri", "jawatan"
    ],
    "TVET": [
        "tvet", "dasar tvet", "majlis tvet", "jpk", "jabatan pembangunan kemahiran", "myskills"
    ]
}

# Default placeholder image path when no image is available
PLACEHOLDER_IMAGE = "/images/news/placeholder-tvet.svg"


def clean_html(raw_html: str) -> str:
    """Remove HTML tags, decode entities, and clean excessive whitespace."""
    if not raw_html:
        return ""
    # Strip HTML tags
    text = re.sub(r"<[^>]+>", " ", raw_html)
    # Decode HTML entities
    text = html.unescape(text)
    # Collapse whitespace
    return " ".join(text.split()).strip()


def infer_category(title: str, description: str) -> str:
    """Infer the most appropriate TVET category from title and description keywords."""
    combined = (title + " " + description).lower()

    scores = {cat: 0 for cat in VALID_CATEGORIES}

    for cat, keywords in CATEGORY_KEYWORDS.items():
        for kw in keywords:
            if kw in combined:
                # Give higher weight to matches in title
                if kw in title.lower():
                    scores[cat] += 3
                else:
                    scores[cat] += 1

    # Return highest scoring category
    best_cat = max(scores, key=scores.get)
    if scores[best_cat] > 0:
        return best_cat

    # Default category
    return "TVET"


def is_valid_image_url(url: str) -> bool:
    """Check if a URL looks like a valid image URL."""
    if not url or not url.strip():
        return False
    url = url.strip()
    # Must be HTTP(S) or a local path
    if not (url.startswith("http://") or url.startswith("https://") or url.startswith("/")):
        return False
    # Reject obviously non-image URLs
    excluded_patterns = [
        "favicon", "logo", "icon", "spacer", "pixel", "tracking",
        "1x1", "blank", "transparent", ".gif?", "ad_"
    ]
    url_lower = url.lower()
    for pattern in excluded_patterns:
        if pattern in url_lower:
            return False
    return True


def make_absolute_url(image_url: str, source_url: str) -> str:
    """Convert a relative image URL to an absolute URL."""
    if not image_url:
        return ""
    image_url = image_url.strip()
    if image_url.startswith("http://") or image_url.startswith("https://"):
        return image_url
    if image_url.startswith("//"):
        return "https:" + image_url
    if source_url:
        return urljoin(source_url, image_url)
    return image_url


def fetch_og_image(article_url: str) -> str:
    """
    Fetch the article page and extract Open Graph image (og:image) meta tag.
    Returns the image URL or empty string.
    Respects timeouts and handles errors gracefully.
    """
    if not article_url:
        return ""

    try:
        import requests
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) TVETExplorerNewsBot/1.0",
            "Accept": "text/html,application/xhtml+xml,*/*"
        }
        # Only fetch the first 50KB to minimise bandwidth
        res = requests.get(article_url, headers=headers, timeout=10, stream=True)
        if res.status_code != 200:
            return ""

        # Read limited content (enough for <head> section)
        content = b""
        for chunk in res.iter_content(chunk_size=8192):
            content += chunk
            if len(content) > 51200:  # 50KB limit
                break
        res.close()

        html_text = content.decode("utf-8", errors="ignore")

        # Look for og:image meta tag
        og_patterns = [
            r'<meta\s+property=["\']og:image["\']\s+content=["\']([^"\']+)["\']',
            r'<meta\s+content=["\']([^"\']+)["\']\s+property=["\']og:image["\']',
            r'<meta\s+name=["\']og:image["\']\s+content=["\']([^"\']+)["\']',
            # twitter:image as fallback
            r'<meta\s+(?:name|property)=["\']twitter:image["\']\s+content=["\']([^"\']+)["\']',
            r'<meta\s+content=["\']([^"\']+)["\']\s+(?:name|property)=["\']twitter:image["\']',
        ]

        for pattern in og_patterns:
            match = re.search(pattern, html_text, re.IGNORECASE)
            if match:
                image_url = html.unescape(match.group(1).strip())
                absolute_url = make_absolute_url(image_url, article_url)
                if is_valid_image_url(absolute_url):
                    return absolute_url

    except Exception as e:
        logger.debug(f"  OG image fetch failed for {article_url}: {e}")

    return ""


def download_image(image_url: str, article_id: int) -> str:
    """
    Download an article image to the local public/images/news/ directory.
    Returns the local path (e.g. /images/news/article-12-a3b4c5.jpg) or
    the original URL if download fails.
    """
    if not image_url or not is_valid_image_url(image_url):
        return ""

    # Don't try to download local paths
    if image_url.startswith("/"):
        return image_url

    try:
        import requests

        # Generate unique filename from URL hash
        url_hash = hashlib.md5(image_url.encode()).hexdigest()[:8]

        # Determine extension from URL
        parsed = urlparse(image_url)
        path_ext = os.path.splitext(parsed.path)[1].lower()
        if path_ext not in (".jpg", ".jpeg", ".png", ".gif", ".webp"):
            path_ext = ".jpg"  # Default to jpg

        filename = f"article-{article_id}-{url_hash}{path_ext}"
        local_path = IMAGE_DIR / filename

        # Skip if already downloaded
        if local_path.exists():
            logger.info(f"  Image already exists: {filename}")
            return f"/images/news/{filename}"

        # Create directory
        IMAGE_DIR.mkdir(parents=True, exist_ok=True)

        # Download
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) TVETExplorerNewsBot/1.0",
            "Accept": "image/*"
        }
        res = requests.get(image_url, headers=headers, timeout=10, stream=True)
        if res.status_code != 200:
            logger.warning(f"  Image download failed (HTTP {res.status_code}): {image_url}")
            return image_url  # Fall back to external URL

        # Check content type
        content_type = res.headers.get("Content-Type", "").lower()
        if content_type and "image" not in content_type and "octet-stream" not in content_type:
            logger.warning(f"  Not an image content-type ({content_type}): {image_url}")
            return image_url

        # Write to file
        with open(local_path, "wb") as f:
            for chunk in res.iter_content(chunk_size=8192):
                f.write(chunk)

        file_size = local_path.stat().st_size
        if file_size < 500:
            # Too small, probably a tracking pixel
            local_path.unlink()
            logger.warning(f"  Image too small ({file_size} bytes), discarded: {image_url}")
            return ""

        logger.info(f"  Downloaded image: {filename} ({file_size:,} bytes)")
        return f"/images/news/{filename}"

    except Exception as e:
        logger.debug(f"  Image download error: {e}")
        return image_url  # Fall back to external URL


def process_article(raw_item: dict, next_id: int, download_images: bool = True) -> dict:
    """
    Transform raw scraped item into a standardized TVET Explorer article object.
    Optionally downloads images to local public folder.
    """
    title = clean_html(raw_item.get("title", ""))
    description = clean_html(raw_item.get("description", ""))

    # Trim description if excessively long (respect copyright excerpt limits)
    if len(description) > 300:
        description = description[:297].rsplit(" ", 1)[0] + "..."

    # Category determination
    category = raw_item.get("category")
    if category not in VALID_CATEGORIES:
        category = infer_category(title, description)

    # Image processing pipeline
    image = (raw_item.get("image") or "").strip()
    source_url = (raw_item.get("sourceUrl") or raw_item.get("url") or "").strip()

    # Step 1: If no image from RSS, try OG image extraction
    if not is_valid_image_url(image) and source_url and download_images:
        logger.info(f"  Fetching OG image for article #{next_id}...")
        image = fetch_og_image(source_url)

    # Step 2: Make URL absolute if relative
    if image and source_url:
        image = make_absolute_url(image, source_url)

    # Step 3: Download image to local folder
    if is_valid_image_url(image) and download_images:
        local_image = download_image(image, next_id)
        if local_image:
            image = local_image

    # Step 4: If still no valid image, use placeholder
    if not image or not is_valid_image_url(image):
        image = PLACEHOLDER_IMAGE

    # Date normalization
    date_str = (raw_item.get("date") or "").strip()

    # Publisher
    publisher = clean_html(raw_item.get("publisher", "Sumber TVET Rasmi"))
    if not publisher:
        publisher = "Sumber TVET Rasmi"

    return {
        "id": next_id,
        "title": title,
        "description": description,
        "category": category,
        "publisher": publisher,
        "date": date_str,
        "image": image,
        "sourceUrl": source_url,
        "featured": False,
        "dateCollected": datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"),
        "status": "pending"
    }

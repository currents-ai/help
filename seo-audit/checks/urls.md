---
sidebar_position: 12
description: "Page addresses that are long, messy or easy to get wrong."
---

# URLs

A short, readable address is easier to share and to trust.

These are small problems. Don't change the address of a page that already gets visitors just to tidy it. If you do change one, redirect the old address to the new one.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## URL path contains uppercase characters {#url_uppercase}

**Notice** · Hygiene

**Why it matters:** URLs are case-sensitive, so uppercase paths can create duplicate URLs and broken links.

**How to fix it:** Use lowercase URLs and 301-redirect uppercase versions to them.

## URL path contains underscores {#url_underscores}

**Notice** · Hygiene

**Why it matters:** Search engines treat underscores as word joiners, so words in the URL are read as one.

**How to fix it:** Use hyphens to separate words in new URLs. Redirect existing ones only if worth the effort.

## URL has query parameters {#url_parameters}

**Notice** · Hygiene

**Why it matters:** Query parameters can create many URLs for the same content and waste crawl budget.

**How to fix it:** Use clean paths for indexable pages, and canonicalise parameter variants to the clean URL.

## URL is longer than the configured maximum {#url_too_long}

**Notice** · Hygiene

**Why it matters:** Long URLs are hard to read and share, and are truncated in search results.

**How to fix it:** Use shorter, descriptive paths for new pages.

The limit is 115 characters.

## URL path contains repeated slashes (//) {#url_multiple_slashes}

**Notice** · Hygiene

**Why it matters:** Repeated slashes create duplicate URLs for the same page.

**How to fix it:** Fix the links that produce double slashes and 301-redirect those URLs to the single-slash version.

## URL path contains non-ASCII characters {#url_non_ascii}

**Notice** · Hygiene

**Why it matters:** Non-ASCII characters are percent-encoded when shared, which makes URLs long and hard to read.

**How to fix it:** Use ASCII characters in URL paths where possible.

{/* checks:end */}

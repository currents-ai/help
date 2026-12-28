---
sidebar_position: 1
description: "Broken pages, server errors, slow answers and pages blocked by robots.txt."
---

# Response codes

Every time someone opens a page, your server answers with a code. `200` means the page is there. A code starting with 4 means it wasn't found or isn't allowed, and one starting with 5 means the server failed.

Fix these first. Nothing else on a page matters if it doesn't open.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## Internal URL returns a 4xx client error {#client_error_4xx}

**Error** · Fix now

**Why it matters:** Search engines drop 4xx URLs from the index, and every internal link to one is a dead end for users and crawlers.

**How to fix it:** Restore the page, or 301-redirect the URL to its closest live replacement and update the links that point at it.

## Internal URL returns a 5xx server error {#server_error_5xx}

**Error** · Fix now

**Why it matters:** Repeated 5xx errors make search engines slow their crawl and eventually drop the URL, and visitors see a broken page.

**How to fix it:** Check the server logs for this URL and fix the failing code or resource, then confirm it returns 200.

## Internal URL gave no HTTP response (timeout, DNS, connection error) {#no_response}

**Error** · Fix now

**Why it matters:** A URL that never answers cannot be crawled or indexed, and visitors who reach it see nothing.

**How to fix it:** Check DNS, TLS and server timeouts for this URL and make sure it responds within a few seconds.

## Page links to internal URLs that return 4xx/5xx or no response {#links_to_broken}

**Error** · Fix now

**Why it matters:** Links to broken internal URLs send users and crawlers to dead ends and waste crawl budget.

**How to fix it:** Update each broken link to point at a live URL, or restore the target page.

## Page returns 200 but reads like an error page (a soft 404) {#soft_404}

**Warning** · Fix now

**Why it matters:** Search engines treat pages that look like errors as soft 404s and drop them, while the 200 status hides the problem.

**How to fix it:** Return a real 404 or 410 for missing content, or restore the page's content if it should exist.

## Internal URL is disallowed by robots.txt {#blocked_by_robots}

**Warning** · Worth doing

**Why it matters:** Search engines cannot read a disallowed page, so its content cannot rank and its links pass nothing.

**How to fix it:** If the page should rank, remove the matching Disallow rule from robots.txt. If it should stay hidden, stop linking to it internally.

## Linked external URL returns an error or no response {#external_broken}

**Warning** · Worth doing

**Why it matters:** Links to dead external pages frustrate users and signal a poorly maintained page.

**How to fix it:** Replace the link with a working source, or remove it.

The audit doesn't visit links to other sites, so the report lists this check as not run.

## Response took longer than 3s {#slow_response}

**Notice** · Worth doing

**Why it matters:** Slow server responses hurt user experience and Core Web Vitals, and reduce how many pages search engines crawl.

**How to fix it:** Profile the server response for this URL and add caching, a CDN or faster queries to bring it under a second or two.

## Page links to external URLs that return an error or no response {#links_to_broken_external}

**Warning** · Worth doing

**Why it matters:** Links to dead external pages frustrate users and make the page look out of date.

**How to fix it:** Replace each broken external link with a working source, or remove it.

The audit doesn't visit links to other sites, so the report lists this check as not run.

{/* checks:end */}

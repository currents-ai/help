---
sidebar_position: 14
description: "Pages, links and files that aren't loaded over HTTPS."
---

# Security

Addresses starting with `https://` are encrypted. Browsers warn visitors about the ones that aren't.

These problems are often left over from moving a site from `http://`, so one change in your site's settings can fix many pages.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## HTTPS page loads resources over plain HTTP {#mixed_content}

**Warning** · Worth doing

**Why it matters:** Browsers block or warn about HTTP resources on HTTPS pages, which breaks content and lowers trust.

**How to fix it:** Load every resource over HTTPS, updating hard-coded http:// URLs in templates and content.

## Internal URL is served over plain HTTP {#http_url}

**Notice** · Worth doing

**Why it matters:** Plain HTTP pages are marked not secure by browsers, and search engines prefer HTTPS.

**How to fix it:** Serve the page over HTTPS and 301-redirect the HTTP URL to it.

## HTTPS page links to plain-HTTP URLs on its own site {#links_to_http}

**Notice** · Hygiene

**Why it matters:** Linking to HTTP versions of your own pages adds a redirect and can trigger security warnings.

**How to fix it:** Update internal links to use the HTTPS URLs.

{/* checks:end */}

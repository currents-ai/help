---
sidebar_position: 4
description: "Canonical tags that are missing, broken or point at the wrong page."
---

# Canonicals

When the same content is at several addresses, a canonical tag tells search engines which one is the original. It's a line in the page's code that most site builders and SEO plugins add for you.

A wrong canonical is worse than none: it can take a good page out of search.

Some checks below mention a `noindex` page. That's a page that asks search engines not to list it. See [Indexability](./indexability.md).

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## Canonical points at a URL that returns 4xx/5xx or no response {#canonical_to_non_200}

**Error** · Fix now

**Why it matters:** A canonical pointing at a broken URL tells search engines to index a page that does not exist.

**How to fix it:** Point the canonical at a live 200 URL, usually the page itself.

## Canonical points at a noindex URL {#canonical_to_noindex}

**Error** · Fix now

**Why it matters:** A canonical to a noindex page asks search engines to index a page that refuses indexing, so neither may rank.

**How to fix it:** Point the canonical at an indexable URL, or remove noindex from the target.

## Page declares conflicting canonicals (several in HTML, or HTML vs HTTP header) {#canonical_multiple}

**Warning** · Worth doing

**Why it matters:** Conflicting canonicals make search engines ignore all of them and choose the indexed URL themselves.

**How to fix it:** Declare one canonical URL, in either the HTML or the HTTP header, and make them agree if both are kept.

## Canonical points at a URL that redirects {#canonical_to_redirect}

**Warning** · Worth doing

**Why it matters:** Canonicals to redirecting URLs send mixed signals and may be ignored by search engines.

**How to fix it:** Point the canonical at the final URL of the redirect.

## Canonical points at another host {#canonical_external}

**Notice** · Worth doing

**Why it matters:** A cross-host canonical hands this page's ranking to another site.

**How to fix it:** Confirm the other host is the intended original. If not, make the canonical point at this site.

## Canonical points at a page that canonicalises somewhere else {#canonical_chain}

**Warning** · Worth doing

**Why it matters:** Search engines may not follow a chain of canonicals and can ignore them all.

**How to fix it:** Point the canonical directly at the final canonical URL.

## Canonical points at a URL blocked by robots.txt {#canonical_to_blocked}

**Warning** · Worth doing

**Why it matters:** Search engines cannot crawl a robots-blocked canonical, so they cannot confirm or index it.

**How to fix it:** Unblock the canonical target in robots.txt, or point the canonical at a crawlable URL.

## Canonical points at a page whose content is substantially different {#canonical_content_mismatch}

**Warning** · Worth doing

**Why it matters:** Search engines treat a canonical as a hint and ignore it when the two pages differ, so this page is not consolidated into the target and may be indexed on its own or dropped.

**How to fix it:** Point the canonical at a page with the same content, or make it self-referencing if this page stands on its own (for example page 2 of a listing).

## Indexable HTML page declares no canonical {#canonical_missing}

**Notice** · Hygiene

**Why it matters:** Without a canonical, search engines guess which version of the URL to index when duplicates exist.

**How to fix it:** Add a self-referencing absolute canonical link to the `<head>`.

## Canonical link uses a relative URL; use an absolute one {#canonical_relative}

**Notice** · Hygiene

**Why it matters:** Relative canonicals are easy to misresolve, for example across HTTP and HTTPS or staging hosts.

**How to fix it:** Use the full absolute URL, including scheme and host, in the canonical link.

{/* checks:end */}

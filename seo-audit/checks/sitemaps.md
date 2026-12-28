---
sidebar_position: 5
description: "Pages missing from your sitemap, or listed there when they shouldn't be."
---

# Sitemaps

A sitemap is a file that lists the pages you want search engines to know about, usually at `/sitemap.xml`. Most site builders and SEO plugins keep it up to date.

If the audit finds no sitemap, these checks don't run.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## URL is in the sitemap but no crawled page links to it {#sitemap_orphan}

**Warning** · Worth doing

**Why it matters:** Pages that nothing links to get little crawl attention and little ranking credit, even if they are in the sitemap.

**How to fix it:** Link to the page from relevant pages and navigation, or remove it from the sitemap if it is obsolete.

## URL is in the sitemap but is not indexable {#sitemap_non_indexable}

**Warning** · Worth doing

**Why it matters:** Listing non-indexable URLs in the sitemap wastes crawl budget and makes search engines trust the sitemap less.

**How to fix it:** Remove the URL from the sitemap, or make the page indexable if it should rank.

## Indexable page is linked internally but missing from the sitemap {#not_in_sitemap}

**Notice** · Hygiene

**Why it matters:** Pages missing from the sitemap can be discovered and refreshed more slowly.

**How to fix it:** Add the URL to the XML sitemap.

{/* checks:end */}

---
sidebar_position: 16
description: "Pages that get visitors from Google but have a problem."
---

# Traffic data

These two checks compare your clicks from Google Search Console with what the audit found. They run after you add your data in the **Traffic data** tab, which needs a login. See [Traffic data](../read-the-report.md#traffic-data) for the steps.

"Enrichment data" below means the file you uploaded.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## URL still gets traffic but is non-200, redirects, is noindex or canonicalised {#traffic_on_non_indexable}

**Error** · Fix now

**Why it matters:** This URL still receives visitors or impressions but cannot rank, so that traffic will be lost.

**How to fix it:** Make the page indexable again if it should rank, or 301-redirect it to the page that should receive the traffic.

## URL appears in the enrichment data but the crawl never found it {#enrichment_not_crawled}

**Warning** · Worth doing

**Why it matters:** A URL with traffic data that the crawl never reached may be orphaned or unlinked and not discoverable.

**How to fix it:** Check whether the URL still exists, then link to it internally or redirect it to its replacement.

{/* checks:end */}

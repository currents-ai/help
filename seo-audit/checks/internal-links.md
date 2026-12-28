---
sidebar_position: 6
description: "Pages that are hard to reach, and links that don't say where they go."
---

# Internal links

Internal links are the links between your own pages. Search engines use them to find pages and to judge which ones matter most to you.

The report's **Link suggestions** tab proposes links to add.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## Indexable page is 4+ clicks from the start URL {#deep_page}

**Notice** · Worth doing

**Why it matters:** Pages many clicks from the start URL are crawled less often and receive less internal link credit.

**How to fix it:** Link to the page from higher-level pages, hubs or navigation so it sits within three clicks.

## Page links to some pages only through links with no anchor text (no text, image alt, aria-label or title) {#empty_anchor_text}

**Warning** · Worth doing

**Why it matters:** When every link to a page is empty, search engines get no description of the target from this page.

**How to fix it:** Add visible link text, or an alt attribute on linked images, that describes the target.

## HTML page has no internal outlinks (a dead end) {#no_internal_outlinks}

**Notice** · Hygiene

**Why it matters:** A page with no internal links is a dead end for users and passes no credit to the rest of the site.

**How to fix it:** Add links to related pages, and make sure site navigation renders on this page.

## Indexable page has a single internal inlink {#only_one_inlink}

**Notice** · Hygiene

**Why it matters:** A page with a single internal link receives little link credit and is easy for crawlers to miss.

**How to fix it:** Add links to the page from other relevant pages.

## Page has rel=nofollow on links to its own site {#internal_nofollow_links}

**Notice** · Hygiene

**Why it matters:** Nofollow on internal links stops credit flowing to your own pages.

**How to fix it:** Remove rel=nofollow from links to your own site unless the target should not be crawled.

## Page links to some pages only through generic anchor text ("click here", "read more"…) {#non_descriptive_anchor_text}

**Notice** · Hygiene

**Why it matters:** Generic anchors like "click here" give search engines and screen readers no context about the target.

**How to fix it:** Give at least one link to each of these pages text that describes it, for example its topic or title.

{/* checks:end */}

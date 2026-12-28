---
sidebar_position: 10
description: "Thin, copied, unclear and competing pages."
---

# Content

These checks read the text of your pages: whether there's enough of it, whether it repeats another page, and whether it says clearly what the page is about.

AI makes some of these judgements, so read the page yourself before you merge or remove anything.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## Indexable page is a stub or placeholder (coming soon, lorem ipsum, an unfilled template) {#content_placeholder}

**Warning** · Fix now

**Why it matters:** Placeholder or stub pages look low quality to search engines and users, and can drag down how the site is judged.

**How to fix it:** Replace the placeholder with real content, or noindex or remove the page until it is ready.

## Page competes with other pages on the site for the same search {#topic_cannibalization}

**Warning** · Fix now

**Why it matters:** Pages targeting the same intent split clicks and links, so none ranks as well as one page would.

**How to fix it:** Merge the overlapping pages into one and redirect the rest, or rewrite each to target a distinct intent.

## Page content is identical to another indexable page {#content_exact_duplicate}

**Warning** · Worth doing

**Why it matters:** Identical pages compete with each other, and search engines index only one of them.

**How to fix it:** Consolidate the duplicates into one page and 301-redirect or canonicalise the others to it.

## Page content is a near duplicate of another indexable page {#content_near_duplicate}

**Warning** · Worth doing

**Why it matters:** Near-duplicate pages split ranking signals and may be filtered out of search results.

**How to fix it:** Merge the pages, canonicalise to the main one, or rewrite each to serve a distinct purpose.

Pages count as near duplicates from 90% similar.

## Page says the same as another page in different words {#content_semantic_duplicate}

**Notice** · Worth doing

**Why it matters:** Pages that say the same thing in different words compete for the same searches.

**How to fix it:** Merge them into one stronger page, or rewrite each to cover a distinct angle.

## Indexable page has fewer words than the thin-content threshold {#content_thin}

**Warning** · Worth doing

**Why it matters:** Thin pages offer little value and are often ranked low or left out of the index.

**How to fix it:** Expand the page with useful content for its topic, or merge it into a related page and redirect.

The threshold is 200 words.

## Indexable page's text doesn't plainly say what it offers or claims {#content_unclear_for_llms}

**Notice** · Worth doing

**Why it matters:** AI assistants and AI search read the page's HTML text without running scripts; when that text has no clear statement to quote, they cite other pages instead.

**How to fix it:** State the page's subject and main point in plain sentences near the top, in the HTML itself rather than in images, video or script-rendered content.

{/* checks:end */}

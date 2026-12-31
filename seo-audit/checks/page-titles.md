---
sidebar_position: 7
description: "Titles that are missing, repeated, too long or too short."
---

# Page titles

The title is the headline people see in search results and on the browser tab. It's set in your page's SEO settings, and can differ from the heading on the page.

Logged in, the **AI fixes** tab drafts titles that are missing, too long or too short.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## HTML page has no `<title>` (or it is empty) {#title_missing}

**Error** · Fix now

**Why it matters:** Without a title, search engines invent one for the result and the page loses its main relevance signal.

**How to fix it:** Add a unique, descriptive `<title>` that names the page's topic in 30 to 60 characters.

## Indexable page shares its title with another indexable page {#title_duplicate}

**Warning** · Worth doing

**Why it matters:** Pages with the same title compete with each other and give search engines no way to tell them apart.

**How to fix it:** Write a unique title for each page that describes what sets it apart.

## Title is longer than the configured maximum {#title_too_long}

**Warning** · Worth doing

**Why it matters:** Search results cut off long titles, so the end of the title is not seen.

**How to fix it:** Shorten the title, keeping the main keyword near the start.

The limit is 60 characters.

## Page has more than one `<title>` {#title_multiple}

**Warning** · Worth doing

**Why it matters:** With several titles, search engines may pick the wrong one or ignore them all.

**How to fix it:** Keep a single `<title>` in the `<head>` and remove the others, often added by a theme or plugin.

## Title is shorter than the configured minimum {#title_too_short}

**Notice** · Hygiene

**Why it matters:** A very short title wastes space in search results and gives little context about the page.

**How to fix it:** Expand the title to describe the page's topic more fully, within 30 to 60 characters.

The minimum is 30 characters.

## Title is identical to the H1 {#title_same_as_h1}

**Notice** · Hygiene

**Why it matters:** An identical title and H1 miss the chance to target a second phrasing of the topic.

**How to fix it:** Consider a title tuned for search results and an H1 written for readers on the page.

{/* checks:end */}

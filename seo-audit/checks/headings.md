---
sidebar_position: 9
description: "Missing, repeated or out-of-order headings."
---

# Headings

Headings give a page its outline. The H1 is the main one, H2s are the sections, and H3s sit inside those. People skim them, and screen readers use them to move around the page.

If many pages have the same problem, look at your theme or template first.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## HTML page has no H1 {#h1_missing}

**Warning** · Worth doing

**Why it matters:** Without an H1, search engines and screen readers lose the clearest statement of what the page is about.

**How to fix it:** Add one H1 near the top of the page that names its main topic.

## Page has more than one H1 {#h1_multiple}

**Notice** · Hygiene

**Why it matters:** Several H1s blur which topic is the main one for readers and assistive tech.

**How to fix it:** Keep one H1 for the main topic and turn the others into H2s.

## Indexable page shares its H1 with another indexable page {#h1_duplicate}

**Notice** · Hygiene

**Why it matters:** Pages with the same H1 look interchangeable to search engines and readers.

**How to fix it:** Write an H1 for each page that reflects what is distinct about it.

## Heading levels skip a step (e.g. H2 followed by H4) {#heading_level_skipped}

**Notice** · Hygiene

**Why it matters:** Skipped heading levels break the outline that screen readers and search engines use to understand structure.

**How to fix it:** Use heading levels in order, for example H2 then H3, without jumping levels.

## H1 is longer than 70 characters {#h1_too_long}

**Notice** · Hygiene

**Why it matters:** A long H1 is harder to scan and dilutes the main topic.

**How to fix it:** Shorten the H1 to a clear statement of the topic, under 70 characters.

## Indexable HTML page has no H2 {#h2_missing}

**Notice** · Hygiene

**Why it matters:** Pages without subheadings are harder to scan and give search engines less structure to work with.

**How to fix it:** Break the content into sections with descriptive H2 headings.

{/* checks:end */}

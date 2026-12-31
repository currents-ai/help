---
sidebar_position: 3
slug: /free-tools/content-freshness-checker
title: Content Freshness Checker
description: See how old a website's pages are and which section to update first.
covers: [TOOL-002, TOOL-023, TOOL-043]
---
# Find the pages that need an update

Content Freshness Checker reads the "last updated" dates in a website's sitemap (the file that lists its pages for search engines) and scores each section by age. You see at a glance which part of your site has been left behind.

- **Time:** about 1 minute
- **You need:** the address of a website with a sitemap. No account.
- **You end up with:** a score for each section, and the one to update first

## Check a website

### 1. Enter the website

Open [acme.bot/tools/content-freshness-checker](https://acme.bot/tools/content-freshness-checker), type the site's address and click **Scan freshness**.

![The Content Freshness Checker page with a site's address entered](/img/help/free-tools/content-freshness-checker/start.png)

### 2. Look at the map

The report opens by itself, usually within a few seconds. Each small rectangle is a page, grouped by section. Green pages are recent, red ones are old. Click a rectangle to visit its page.

![A report with its score and a map of the site's pages](/img/help/free-tools/content-freshness-checker/report.png)

### 3. Find the section to start with

Scroll down to the table. It gives every section a score from 0 to 100, and says what to do about it. Scores run from high to low, so the oldest sections are near the end, just above any marked "n/a" (no dates). Start with a low score that covers many pages. A section with a single old page can wait.

![The table of sections, each with a score and what it means](/img/help/free-tools/content-freshness-checker/sections.png)

In this picture that's `/blog`: 52 pages with a score of 42.

### 4. Choose which pages to update

An old page isn't always a problem. Update the ones that still bring visitors, or used to. In Google Search Console, open **Performance** and compare the last 3 months with the 3 before. The old pages that are losing clicks come first.

## How the score works

Each page gets points for its age. A section's score is the average of its pages.

| Last updated | Points |
| --- | --- |
| Under 30 days ago | 100 |
| 30 to 90 days | 75 |
| 91 to 180 days | 50 |
| 181 to 365 days | 25 |
| Over a year | 0 |
| No date | Not counted |

## When it goes wrong

- **"No Sitemap Found".** The site has no sitemap where the tool looked. If you know its address, click **New run** and paste it into **Domain or sitemap URL**. When the scan finishes, click **Open it**.
- **Every page looks new.** Some websites change all their dates whenever they're published. The score can't be trusted then.
- **Many pages are grey.** Their dates are missing from the sitemap. Check the sitemap settings of your site builder or SEO plugin.

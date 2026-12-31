---
sidebar_position: 2
slug: /free-tools/sitemap-extractor
title: Sitemap Extractor
description: List every page in a website's sitemap, with a keyword for each, and download it as a spreadsheet.
covers: [TOOL-001, TOOL-009, TOOL-011]
---
# List every page and keyword in a sitemap

A sitemap is a file where a website lists its pages for search engines. Sitemap Extractor reads that file for any website, groups the pages by section and works out a keyword from each page's address. Use it to see what a competitor writes about, or to get a list of your own pages.

- **Time:** about 1 minute
- **You need:** the address of any public website. No account.
- **You end up with:** a list of pages and keywords you can open in a spreadsheet

## Extract the pages

### 1. Enter the website

Open [acme.bot/tools/sitemap-extractor](https://acme.bot/tools/sitemap-extractor), type the site's address (`example.com` is enough) and click **Extract keywords**. You don't need to know where the sitemap is.

![The Sitemap Extractor page with a site's address entered](/img/help/free-tools/sitemap-extractor/start.png)

### 2. Read the report

The report opens by itself, usually within a few seconds. Each group is a section of the site: `/blog` holds the pages under `/blog/`. Top-level pages, such as `/pricing`, are together in `/_core`. The first group is open. Click another one to open it.

![A report, with the pages of the blog section and their keywords](/img/help/free-tools/sitemap-extractor/report.png)

- **Keyword** comes from the words in the page's address. It's what the page seems to be about, not a keyword it's known to rank for.
- **Last updated** is the date the website gives in its sitemap.

### 3. Download the list

Click **Export CSV** at the top right of the report. The file has the category, keyword, address and date of every page, and opens in Excel or Google Sheets.

### 4. Scan a bigger site

A scan stops at 2,000 pages. For a bigger site, click **New run**, enter the site again, raise **Max URLs to scan** (up to 5,000) and click **Extract Keywords**. The old report stays on screen until the new one is ready. Then click **Open it**.

![The New run window, with the number of pages to scan](/img/help/free-tools/sitemap-extractor/new-run.png)

## When it goes wrong

- **"Could not extract sitemap keywords. Please try again."** The site has no sitemap, or its address has a typing mistake. Open `example.com/sitemap.xml` with your site's address to see whether there is one.
- **Pages are missing.** The tool only sees what's in the sitemap. To find pages through links as well, run an [SEO Audit](https://acme.bot/seo-audit).

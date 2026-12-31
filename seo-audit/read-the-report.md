---
sidebar_position: 3
description: What each tab of an SEO Audit report shows, and what to do with it.
covers: [AUDIT-018, AUDIT-RZXC, AUDIT-021, AUDIT-023, AUDIT-024, AUDIT-069, AUDIT-057, AUDIT-026, AUDIT-030, AUDIT-031, AUDIT-035, AUDIT-036, AUDIT-040, AUDIT-041, AUDIT-044, AUDIT-045, AUDIT-047]
---

# Read the report

Start with **Overview** and **Issues**. The other tabs answer one question each, so open them when you have that question. On a narrow screen, scroll the row of tabs sideways to reach the last ones.

Click the ⓘ at the right end of the row for an explanation of the tab you're on.

Some words come up in several tabs:

- **Inlinks** or **Links in:** how many links on your own site lead to a page.
- **Link score:** how well linked a page is compared with the rest of your site. 100 is the highest.
- **Hops:** how many redirects it takes to reach the final page.
- **Fired:** a check found a problem.

## Issues: what should I fix?

**Group by Priority** lists what the audit found, most important first. The order takes into account how serious the problem is and how well linked the affected pages are, so a problem on your main pages comes before the same problem on a forgotten one.

Each issue also has a severity:

- **Error:** something is broken.
- **Warning:** something is likely to hurt how the page ranks or looks in search.
- **Notice:** worth knowing, and sometimes intended.

**Group by Category** shows where the problems are. Each row is a part of your site, each column a kind of check. The redder the cell, the more of those pages have a problem. Dark red is more than half. Click a cell to see its pages.

![The Issues tab grouped by category, with a grid of site sections](/img/help/seo-audit/categories.png)

Below the grid, each category says how many of its checks passed. [Checks](./checks/index.md) explains every one.

## Pages: how is this page doing?

Every page the audit reached. The chart shows how many clicks each page is from your home page. Pages far from it are visited less often by search engines.

![The Pages tab, with a chart of how deep the pages sit](/img/help/seo-audit/pages.png)

Under the chart, filter the table by issue, status or section, or search for an address. Click a page to see its problems, the links to and from it, and its images.

To find where your time pays off, switch the chart to **Importance × health**. Pages past both dashed lines, marked **Important and broken**, are well linked and have more serious problems than most.

## Redirects: which links are out of date?

A redirect sends visitors from an old address to a new one. It works, but it costs time. **Links in** counts the links on your own site that still use the old address. Click a row to see each hop and the final address.

In the same panel, open **Repoint … links to the final URL** for the pages that have those links. It only shows them; you change the links on your site. It lists the first 20. For all of them, click **Export CSV** and download **Internal links**.

![The Redirects tab](/img/help/seo-audit/redirects.png)

## Duplicates: do I have the same page twice?

Groups of pages whose text is the same or nearly the same. Keep one of each group and redirect the others to it. If all of them have to stay, name the main one in a [canonical tag](./checks/canonicals.md).

## Topics: are my pages competing with each other?

When two pages answer the same search, they split the clicks. This tab lists those groups and suggests what to do:

- **Merge:** combine them into one page and redirect the others.
- **Differentiate:** keep both, and give each its own angle.

![The Topics tab, listing groups of pages that compete](/img/help/seo-audit/topics.png)

Click a group for the reason and a suggested angle for each page. AI writes these, so check them against what you know about your readers.

## Link suggestions: which pages need more links?

Pages that few others link to, and the pages that could link to them. Add the link where it fits the text, using the anchor text shown (the words people click).

![The Link suggestions tab](/img/help/seo-audit/link-suggestions.png)

## Export to a spreadsheet

Click **Export CSV** at the top right. **Issue summary** has one row per check that found something, **Every page** one row per page. There's also a file for each category, handy for passing one job to a developer.

## Tabs that need a login

On a report made without an account, these tabs only say what they do. Log in for free and audit the site again to use them.

### Compare and History

**Compare** shows what's new, fixed and still there since an earlier audit of the same site. **History** lists all the audits of the site. Both need at least two audits, so run another one after you've made your changes.

### AI fixes

Drafts of titles, meta descriptions and image alt text for the pages that need them, next to what each page has now. Each section has a button such as **Write 12 drafts**. Click it, check the drafts, then copy them into your site. Nothing on your site changes by itself.

### AI columns

Asks the AI one question about every page, such as "Who is this page for?", and adds the answers as a column you can export.

Each audit comes with a small AI allowance. When it's used up, the AI buttons stop working for that audit.

### Traffic data

Adds your clicks from Google Search Console, so you can see which problem pages people really visit:

1. In Search Console, open **Performance**, click **Export** and download the CSV.
2. Unzip the download.
3. In the report's **Traffic data** tab, click **Upload CSV** and choose `Pages.csv`.
4. Click **Add and re-check**.

If you see "No column of page URLs found", you picked another file from the download. Choose `Pages.csv`.

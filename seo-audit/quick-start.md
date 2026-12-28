---
sidebar_position: 2
description: Audit a website with ACME.BOT and find the first thing to fix, without an account.
covers: [AUDIT-001, AUDIT-009, AUDIT-016, AUDIT-019, AUDIT-8FHC, AUDIT-032]
---

# Audit your website

You enter your site's address, ACME.BOT reads its pages, and you get a report with the most important problems at the top.

- **Time:** about 5 minutes for a site of 100 pages
- **You need:** the address of a public website. No account.
- **You end up with:** a report, and the first problem to fix

## Run the audit

### 1. Enter your site

Open [acme.bot/seo-audit](https://acme.bot/seo-audit), type your site's address (`example.com` is enough) and click **Audit my site**.

![The SEO Audit page with a site's address entered](/img/help/seo-audit/start.png)

### 2. Wait for the crawl

The audit starts at your home page and follows its links, along with the pages in your sitemap (a file that lists your pages for search engines), up to 5 pages a second. A site of 100 pages takes a minute or less; 1,000 pages takes at least 4. Keep the tab open: the report opens by itself when it's ready. The count can stand still for a while; the clock shows the audit is running.

![An audit running, with its progress and clock](/img/help/seo-audit/running.png)

## Find what to fix

### 3. Check that the audit saw your whole site

The report opens on **Overview**. Look at **Pages crawled** first. If it's far below the number of pages you think you have, the rest of the report is missing them too. It can be higher than **Sitemap URLs**, because the audit also finds pages through links.

![The report's Overview tab](/img/help/seo-audit/overview.png)

Scroll to the bottom for **What this audit couldn't check**. The three notes in this picture are on every report without an account. If yours has others, see [The audit missed some of my pages](./faq.md#the-audit-missed-some-of-my-pages).

![The notes on what the audit couldn't check](/img/help/seo-audit/not-checked.png)

### 4. Open the Issues tab

Click **Issues**. The problems are already in the order to work through them:

- **Fix now:** broken pages, and problems that can keep a page out of search or cost it visitors.
- **Worth doing:** problems that hold a page back.
- **Hygiene:** small things to tidy when you're editing the page anyway.

![The Issues tab, grouped by priority](/img/help/seo-audit/issues.png)

### 5. Open the first issue

Click the first issue under **Fix now**. A panel explains why it matters and how to fix it, and lists every page that has it.

If you meet a word you don't know, find the issue's category in [Checks](./checks/index.md). Each page there starts by explaining its subject.

![An issue's panel, with why it matters, how to fix it and its pages](/img/help/seo-audit/issue.png)

Then ask whether it's a mistake at all. A login page that's kept out of search, like the one in this picture, may be exactly what you want. If so, move on to the next issue.

Before fixing pages one at a time, look at how many are listed. The same problem on dozens of pages usually comes from one template or plugin setting, so one change fixes them all.

### 6. Fix it, then audit again

Make the change on your website. Then click **New run** at the top right of the report, enter your site again and click **Start audit**. When the issue is gone from the list, it's fixed. Without an account you have 5 audits a day, so make a few fixes before each one.

![The New run window](/img/help/seo-audit/new-run.png)

## Keep your report

Without an account, a report is deleted after 10 days. Until then, anyone with its link can open it, so you can send the link to a colleague or your developer. If the page stays blank, reload it.

To keep your reports, click **Log in for free** at the bottom of the report. ACME.BOT runs the audit again in your account, this time for up to 10,000 pages.

Once you're logged in, open the audit from **Tools** in the left sidebar. Your earlier audits are under **Past runs**.

## Next

- [Read the report](./read-the-report.md): what each tab is for.
- [Checks](./checks/index.md): every check, why it matters and how to fix it.

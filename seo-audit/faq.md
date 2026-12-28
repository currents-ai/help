---
sidebar_position: 5
description: Answers about SEO Audit's limits, missing pages, and what it does to your website.
covers: [AUDIT-004, AUDIT-034]
---

# Questions and answers

## Does the audit change my website?

No. It reads your pages like a visitor does. Every fix is yours to make, including the ones AI drafts for you.

## Will it slow my site down?

It asks for at most 5 pages a second, and slows down if your server says it's too much.

## The audit missed some of my pages

Look at **What this audit couldn't check**, at the bottom of **Overview**. The usual reasons:

- **The page limit was reached.** Without an account an audit stops at 1,000 pages. Log in for free for up to 10,000.
- **Your `robots.txt` blocks them.** This file tells crawlers where not to go, and the audit obeys it.
- **Nothing links to them.** The audit finds pages through links and your sitemap. A page in neither can't be found by search engines either, so link to it.
- **The links are added by JavaScript.** The audit reads the page as your server sends it, and doesn't run scripts.

## The report says my page has no text, but I can see it

Your page probably adds its text with JavaScript, which the audit doesn't run. Many AI assistants don't either, so it's worth having your server send the text with the page.

## Can I check only some pages?

Yes. Click **New run** in a report and change **What to crawl**:

- **Only these URLs (list mode)** checks the addresses you enter, one per line.
- **Only sitemap URLs** checks the pages in your sitemap.

## "You've hit today's limit"

Without an account you get 5 audits a day. Log in for free to carry on, or come back tomorrow.

## Why does a check say it didn't run?

It needed something this audit didn't have. The two traffic checks need your Search Console data, the sitemap checks need a sitemap, and the two checks on links to other websites aren't part of the audit.

## Do I have to fix everything?

No. Finish **Fix now**, then work through **Worth doing**. Some issues describe things you did on purpose, such as keeping a login page out of search. Leave those.

## My audit stopped before the report

Without an account, run it again. Logged in, open **Past runs** and click the audit to see why it stopped. If **Resume crawl** is there, click it to carry on from where it stopped.

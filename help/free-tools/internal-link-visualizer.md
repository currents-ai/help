---
sidebar_position: 4
slug: /free-tools/internal-link-visualizer
title: Internal Link Visualizer
description: See how a website's pages link to each other, and find the ones nothing links to.
covers: [TOOL-003, TOOL-010, TOOL-027, TOOL-028, TOOL-029, TOOL-030]
---
# See how your pages link to each other

Internal Link Visualizer draws your website as a map. Each dot is a page, and the lines are the links between them. Use it to find *orphans*: pages that no other page links to, so visitors and search engines rarely reach them.

- **Time:** about 2 minutes
- **You need:** the address of a public website. No account.
- **You end up with:** a map of up to 50 pages, and a list of those that need links

## Draw the map

### 1. Enter the website

Open [acme.bot/tools/internal-link-graph](https://acme.bot/tools/internal-link-graph), type the site's address and click **Crawl site**. Enter it the way it opens in your browser: `www.example.com` and `example.com` count as different sites.

![The Internal Link Visualizer page with a site's address entered](/img/help/free-tools/internal-link-graph/start.png)

### 2. Read the map

The report opens by itself in about half a minute.

![The map of a site's pages, with the filters above it](/img/help/free-tools/internal-link-graph/graph.png)

- **Your home page is in the middle.** Each ring further out is one more click away.
- **The colour** shows the section a page belongs to. The key is under the map.
- **A bigger dot** has more pages linking to it.
- **A faded dot with a dashed ring** is an orphan.

Scroll on the map to zoom, or click **Fullscreen** for more room.

## Find pages that need links

### 3. List the orphans

Above the map, click **Orphans**, then **Table**. The list now holds only the pages nothing links to.

![The table view, showing only orphan pages](/img/help/free-tools/internal-link-graph/orphans.png)

The other filters work the same way:

- **Hubs:** the pages most others link to, such as your home page. A link from a hub helps a page get found.
- **Dead ends:** pages that don't link to any other page.

### 4. Look at one page

Click a page in the table, or a dot on the map. The panel on the right shows how many links lead to it (**Inbound**) and away from it (**Outbound**), and the words those links use.

![A page's details beside the table](/img/help/free-tools/internal-link-graph/page.png)

### 5. Add links on your website

For each orphan you want people to find, add a link from a related page or a hub. Use words that say what the page is about, not "click here". Leave out pages that are meant to be hard to find, such as old campaign pages.

## Check more than 50 pages

A crawl stops at 50 pages. On a bigger site, a page can look like an orphan only because the page linking to it wasn't read. Click **New run** and raise **Max pages to crawl**, up to 200. That takes a minute or two. When it finishes, click **Open it**.

![The New run window, with the number of pages to crawl](/img/help/free-tools/internal-link-graph/new-run.png)

For a whole website, run an [SEO Audit](https://acme.bot/seo-audit). It reads up to 1,000 pages without an account and suggests which links to add.

## When it goes wrong

- **Only your home page shows.** The tool found no links in it and no sitemap. This happens when a site adds its links with JavaScript, which the tool doesn't run.
- **Another page is in the middle instead of your home page.** Run it again with `www.` added to the address, or taken away.
- **A page you know is linked shows as an orphan.** The link may go to an old address that redirects, or come from a page the crawl didn't reach.

---
sidebar_position: 2
description: "Redirect chains, loops and links that still use an old address."
---

# Redirects

A redirect sends visitors from an old address to a new one. You need them when a page moves. They cause trouble when they pile up, go in circles or end nowhere.

The report's **Redirects** tab shows each one hop by hop.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## Redirect chain loops back on itself {#redirect_loop}

**Error** · Fix now

**Why it matters:** A redirect loop never reaches a page, so neither users nor search engines can load it.

**How to fix it:** Fix the redirect rules so the URL resolves to a single final page that returns 200.

## Redirect ends at a URL that returns an error {#redirect_to_error}

**Error** · Fix now

**Why it matters:** A redirect that ends at an error page loses the URL from the index and lands users on a dead end.

**How to fix it:** Point the redirect at a live page, or restore the destination page.

## HTTPS URL redirects to a plain-HTTP URL (security downgrade) {#redirect_https_to_http}

**Warning** · Fix now

**Why it matters:** Downgrading from HTTPS to HTTP exposes visitors to interception and triggers browser security warnings.

**How to fix it:** Redirect to the HTTPS version of the destination and serve the whole site over HTTPS.

## Internal URL uses a temporary redirect (302/303/307) {#redirect_temporary}

**Notice** · Worth doing

**Why it matters:** Temporary redirects tell search engines to keep the old URL indexed, so the new URL may not get the credit.

**How to fix it:** Use a 301 or 308 if the move is permanent. Keep the 302 only for genuinely temporary moves.

## Redirect takes two or more hops to reach its destination {#redirect_chain}

**Warning** · Worth doing

**Why it matters:** Each extra hop slows the page, and search engines may stop following long chains before the final URL.

**How to fix it:** Redirect the first URL straight to the final destination and update internal links to the final URL.

## Page redirects with a meta refresh instead of an HTTP redirect {#meta_refresh_redirect}

**Warning** · Worth doing

**Why it matters:** Meta refresh redirects are slower and less reliably passed on by search engines than HTTP redirects.

**How to fix it:** Replace the meta refresh with a 301 redirect on the server.

## Internal URL redirects (3xx) {#redirect}

**Notice** · Hygiene

**Why it matters:** Each redirect adds a request for users and crawlers, and internal links to redirecting URLs dilute link signals slightly.

**How to fix it:** Keep the redirect for old links, but point internal links straight at the final URL.

## Page links to internal URLs that redirect {#links_to_redirect}

**Notice** · Hygiene

**Why it matters:** Internal links to redirecting URLs add a hop for every click and crawl.

**How to fix it:** Update the links to point directly at the final URL.

{/* checks:end */}

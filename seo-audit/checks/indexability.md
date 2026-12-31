---
sidebar_position: 3
description: "Pages that tell search engines to stay away, on purpose or by accident."
---

# Indexability

A page can ask search engines not to list it, with a `noindex` tag in its code. That's right for a login or thank-you page, and costly on a page you want people to find.

Go through the list and ask of each page: should this show up in search?

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## Page is noindex (meta robots or X-Robots-Tag) {#noindex}

**Warning** · Fix now

**Why it matters:** A noindex page is removed from search results and cannot rank.

**How to fix it:** If the page should rank, remove noindex from the meta robots tag and X-Robots-Tag header. If not, confirm it is intentional.

## Page's meta robots is nofollow, so none of its links pass link credit {#nofollow_meta}

**Notice** · Worth doing

**Why it matters:** A page-level nofollow stops search engines following any of its links, so linked pages get no credit.

**How to fix it:** Remove nofollow from the meta robots tag unless you deliberately want none of the page's links followed.

## Page is noindex but its canonical points to another URL, which sends search engines mixed signals {#noindex_with_canonical}

**Warning** · Worth doing

**Why it matters:** Noindex and a canonical to another URL send conflicting signals, and search engines may drop both pages.

**How to fix it:** Pick one signal: keep the canonical and remove noindex, or keep noindex and make the canonical self-referencing.

## Page canonicalises to a different URL {#canonicalised}

**Notice** · Hygiene

**Why it matters:** A canonicalised page is not indexed itself; search engines index the canonical URL instead.

**How to fix it:** Confirm the canonical is intended. If this page should rank, make its canonical point at itself.

{/* checks:end */}

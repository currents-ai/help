---
sidebar_position: 15
description: "Two tags every page needs: one for phones, one for its language."
---

# Head tags

Two short tags belong in the code of every page. One makes it fit a phone's screen, the other names its language. Both live in your theme or template, so you add them once for the whole site.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## HTML page has no meta viewport, so it doesn't fit phone screens {#viewport_missing}

**Warning** · Worth doing

**Why it matters:** Without a viewport tag, mobile browsers render the desktop layout zoomed out, which hurts mobile usability and ranking.

**How to fix it:** Add `<meta name="viewport" content="width=device-width, initial-scale=1">` to the `<head>`.

## HTML page declares no `<html lang>` {#lang_missing}

**Notice** · Hygiene

**Why it matters:** Without a lang attribute, screen readers and translation tools may use the wrong language.

**How to fix it:** Add a lang attribute to the `<html>` tag, for example lang="en".

{/* checks:end */}

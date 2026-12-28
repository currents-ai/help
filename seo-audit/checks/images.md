---
sidebar_position: 11
description: "Images without alt text or a set size."
---

# Images

Alt text describes an image to people who can't see it, and to search engines. A set width and height stops the page jumping around as it loads.

Logged in, the **AI fixes** tab drafts missing alt text.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## Page has images with no alt attribute {#image_missing_alt}

**Warning** · Worth doing

**Why it matters:** Images without alt text are invisible to screen readers and to image search.

**How to fix it:** Add an alt attribute describing each image, or alt="" for purely decorative images.

## Page has images without width/height attributes (layout shift) {#image_missing_dimensions}

**Notice** · Hygiene

**Why it matters:** Images without width and height cause layout shift as the page loads, which hurts Core Web Vitals.

**How to fix it:** Set width and height attributes on each `<img>`, matching the image's aspect ratio.

## Page has image alt text longer than 100 characters {#image_alt_too_long}

**Notice** · Hygiene

**Why it matters:** Long alt text is tiring for screen reader users and may be treated as keyword stuffing.

**How to fix it:** Shorten the alt text to a concise description under 100 characters.

{/* checks:end */}

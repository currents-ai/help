---
sidebar_position: 13
description: "The title, text and picture people see when a page is shared."
---

# Social tags

Social tags decide how a page looks when someone shares its link on LinkedIn, Facebook, X or Slack. The ones starting with `og:` are called Open Graph tags. Most site builders and SEO plugins can fill them in for every page.

They don't affect your ranking in search.

{/* checks:start (written by `npm run docs -- checks`; edit above this line) */}

## Indexable page has no og:image, so shared links show no picture {#og_image_missing}

**Warning** · Worth doing

**Why it matters:** Shared links without og:image render without a picture and get fewer clicks on social platforms.

**How to fix it:** Add an og:image meta tag pointing at an absolute HTTPS image URL, ideally 1200x630 pixels.

## og:image or twitter:image is not a full http(s) URL, so social platforms ignore it {#og_image_not_absolute}

**Warning** · Worth doing

**Why it matters:** Social platforms ignore relative image URLs, so shares show no picture.

**How to fix it:** Use the full absolute HTTPS URL in og:image and twitter:image.

## Indexable page shares its og:title with other pages, though its title is unique {#og_title_duplicate}

**Warning** · Worth doing

**Why it matters:** Shared links from different pages all show the same headline, so people cannot tell what each link is about.

**How to fix it:** Set og:title per page, usually from the page title; check the template or SEO plugin that fills it in.

## Declared og:image size is below 600×315 {#og_image_too_small}

**Warning** · Worth doing

**Why it matters:** Below this size social platforms show a small thumbnail instead of a large preview, or no picture at all.

**How to fix it:** Use an og:image of at least 1200×630 pixels and declare its real size in og:image:width and og:image:height.

## Indexable page has no og:title {#og_title_missing}

**Notice** · Hygiene

**Why it matters:** Without og:title, social platforms guess a title for shared links.

**How to fix it:** Add an og:title meta tag, usually matching the page title.

## Indexable page has no og:description {#og_description_missing}

**Notice** · Hygiene

**Why it matters:** Without og:description, social platforms show no summary, or a snippet from the page text, for shared links.

**How to fix it:** Add an og:description meta tag that summarises the page.

## og:url differs from the page's canonical URL {#og_url_mismatch}

**Notice** · Hygiene

**Why it matters:** An og:url that differs from the canonical can split social share counts across URLs.

**How to fix it:** Set og:url to the page's canonical URL.

## Indexable page has no twitter:card {#twitter_card_missing}

**Notice** · Hygiene

**Why it matters:** Without twitter:card, links shared on X show a plain small preview.

**How to fix it:** Add a twitter:card meta tag, usually summary_large_image.

## Indexable page shares its og:description with other pages, though its meta description is unique {#og_description_duplicate}

**Notice** · Hygiene

**Why it matters:** Shared links from different pages all show the same summary.

**How to fix it:** Set og:description per page, usually from the meta description; check the template or SEO plugin that fills it in.

## og:title is longer than 90 characters {#og_title_too_long}

**Notice** · Hygiene

**Why it matters:** Social platforms cut long share titles off mid-sentence.

**How to fix it:** Shorten og:title, keeping the point of the page in the first words.

## og:description is longer than 200 characters {#og_description_too_long}

**Notice** · Hygiene

**Why it matters:** Social platforms show one or two lines of the description and cut the rest.

**How to fix it:** Shorten og:description to one or two sentences.

## Page sets Open Graph tags but no og:type {#og_type_missing}

**Notice** · Hygiene

**Why it matters:** og:type is one of the four required Open Graph properties; without it platforms assume a generic website.

**How to fix it:** Add og:type, for example "article" for posts and "website" otherwise.

{/* checks:end */}

# How we write help docs

The reader is stuck on a task and wants to get back to work. Give them the next click.

## A guide, in order

1. **Title:** the task, starting with a verb. "Connect a GitHub repository to ACME.BOT".
2. **One short paragraph:** what they'll do and why it works that way.
3. **The summary box:** a list of **Time**, **You need** and **You end up with**.
4. **Numbered steps:** `### 1. Open Connectors`. One action each, then what they should see, then the picture.
5. **When it goes wrong:** the messages people really get, and what to do about each.

`help/connectors/github.md` is the model.

## Words

- Say "you". Present tense. Start a step with the verb: "Click **Save**".
- Names on screen are **bold** and spelled exactly as they appear. Things to type are in `code`.
- Say where to look before what to do: "At the top right, click **New run**".
- Explain a technical word the first time, in the same sentence.
- Give the number: "about 5 minutes", "up to 1,000 pages". Not "quickly" or "many".
- Leave out "simply", "just", "easily", "please note", "seamless", "powerful" and "robust".
- No long dashes. Use a comma, a colon or a new sentence.
- Say when something costs money, can't be undone, or needs a login. Say it before the step, not after.

## Pictures

- Keep ACME.BOT's sidebar in view, so the reader sees which item is selected.
- Crop to the step. The text in the picture must be readable without zooming.
- Never show a real person's email address, a password, a key or an account ID.
- Describe the picture in its alt text: "The report's Issues tab, grouped by priority".
- Store them in `static/img/help/<guide>/`.

## This repo is public

Anything committed here can be read by anyone, even before it's published. No staging addresses, test accounts, internal notes or features that aren't released yet.

## Page settings

- `description` is one sentence for search results.
- `slug` is the address. Don't change it once the page is live.
- `covers` lists the test cases a guide describes. It's how a release finds the pages it affects; readers don't see it.
- In `seo-audit/checks/`, edit only what's above the `checks:start` line. The rest is written from the audit's own rules.

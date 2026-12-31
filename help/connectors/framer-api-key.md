---
sidebar_position: 5
slug: /framer-api-key
title: Framer
covers: [CONN-041, CONN-042, CONN-043, CONN-Q81C, CONN-044]
---
# Connect your Framer site to ACME.BOT

ACME.BOT adds posts to a CMS collection in your Framer project through Framer's Server API. You create an API key in your project's settings, and hand it to ACME.BOT with the project's URL.

- **Time:** about 5 minutes
- **You need:** edit access to the Framer project, and a blog collection in its CMS
- **You end up with:** a Framer API key and your project URL

## Before you start

Your project needs a CMS collection for the posts, with:

- a **Plain Text** field for the title (Framer's default **Title** field works),
- a **Formatted Text** field for the article body,
- optionally, an **Image** field for the featured image,
- and a **CMS page** for the collection, so each post gets its own URL.

To check the fields, open **CMS** from the main menu, pick the collection, and open the **Fields** tab. The icon beside each field shows its type.

![A blog collection's fields in Framer's CMS](/img/help/connectors/framer-api-key/cms-fields.png)

To add the CMS page, open **Canvas**, click **+** beside **Pages**, then **New CMS page** → your collection → **Detail page**. If the collection already has one, it's listed under **Pages** and **Detail page** is greyed out.

![Adding a CMS page for the collection](/img/help/connectors/framer-api-key/cms-page.png)

ACME.BOT doesn't create the collection or its page. Field names don't matter: you choose which field gets each value while connecting.

:::tip
The **Acme.Bot** plugin for Framer checks all of this for you. Open it from **Plugins** in your project: it lists your collections, ticks off the fields a post needs, finds the CMS page, then opens ACME.BOT with your collection already chosen.

![The Acme.Bot plugin checking a Framer project](/img/help/connectors/framer-api-key/plugin-check.png)
:::

## Create the API key in Framer

### 1. Open Settings

In your Framer project, click the main menu at the top left (it shows the current view, such as **Canvas**), then click **Settings**.

![Open Settings from the main menu](/img/help/connectors/framer-api-key/step-1.png)

### 2. Stay on General

Settings opens on **General**, under **Site** in the left sidebar. Scroll down the page.

![General settings](/img/help/connectors/framer-api-key/step-2.png)

### 3. Find API keys

At the bottom of **General** is the **API keys** section, with any keys the project already has. Click **Add**.

![The API keys section](/img/help/connectors/framer-api-key/step-3.png)

### 4. Name the key and create it

The **Create API key** dialog asks for a name. Enter one you'll recognise later, such as `Acme.Bot`, and click **Create**.

![Name and create the API key](/img/help/connectors/framer-api-key/step-4.png)

### 5. Copy the key

The **Copy API key** dialog shows the new key, which starts with `fr_`. Click **Copy token**.

Framer shows the key only this once: after you click **Done** you can't view it again. Keep this tab open until you've pasted it into ACME.BOT, or create a new key if you lose it.

![Copy the API key](/img/help/connectors/framer-api-key/step-5.png)

:::caution
Treat the key like a password. Anyone holding it can change this project's CMS and publish the site. Paste it straight into ACME.BOT; don't email it or put it in a shared doc. If it leaks, revoke it under **API keys** (hover its row and click the icon at the end) and reconnect with a new one.
:::

The key acts as the person who created it. If that person leaves the project, publishing stops; create a new key and reconnect.

### 6. Copy the project URL

Copy your project's address from the browser's address bar. It looks like `https://framer.com/projects/Your-Site--a1b2c3d4`. Anything after it, such as `?node=…`, can stay or go.

Use the main project, not a branch: ACME.BOT won't connect to a branch URL.

## Connect in ACME.BOT

If you came from the Acme.Bot plugin, ACME.BOT opens on step 9 with your collection already chosen. Paste the project URL and key there.

### 7. Open Connectors

In ACME.BOT, click **Connectors** in the left sidebar, then click **Create Connector** at the top right of the **Publish Connector** tab.

![Open Connectors in ACME.BOT](/img/help/connectors/framer-api-key/step-7.png)

### 8. Choose Framer

On the **Connector Type** step, open the dropdown, choose **Framer** (you may need to scroll the list) and click **Next**.

![Choose Framer](/img/help/connectors/framer-api-key/step-8.png)

### 9. Paste the project URL and key

Fill in the two values from steps 5 and 6:

| Field | What to paste |
| --- | --- |
| Framer Project URL | The project address, e.g. `https://framer.com/projects/Your-Site--a1b2c3d4` |
| API Key | The key you copied in step 5 |

The API Key field is masked, so paste rather than retype. Click **Connect**. ACME.BOT opens the project to check the key.

![Paste the project URL and key](/img/help/connectors/framer-api-key/step-9.png)

### 10. Pick the collection

Choose the CMS collection your posts go into, and click **Next**. Only collections you made are listed; collections a plugin manages can't be written to. A collection marked **(no CMS page yet)** works, but its posts won't have a URL until you add a CMS page for it.

![Pick the collection](/img/help/connectors/framer-api-key/step-10.png)

### 11. Match the fields

ACME.BOT lists each value a post carries with a dropdown of your collection's fields: **Title** and **Article body** (both required), then **Author**, **Summary**, **Featured image** and **Thumbnail image**. Title starts on your collection's first Plain Text field; choose your Formatted Text field for Article body. Leave the rest on **None** if your collection has no field for them.

![Match the fields](/img/help/connectors/framer-api-key/step-11.png)

When you click **Next**, ACME.BOT adds a draft test item to the collection and removes it straight away. That's how it checks the key can write, so you may see it flash by in the CMS.

### 12. Name the connector and choose when to publish

On **Meta Fields**, give the connector a name (`Framer` is fine), then choose under **When a post is published**:

- **Publish my Framer site** (default): the post goes live right away. Framer publishes the whole site at once, so any other CMS posts that aren't drafts go live too, along with unpublished page edits. Posts marked as draft stay hidden.
- **Only add it to the CMS; I'll publish the site myself**: the post waits in your CMS until you press **Publish** in Framer.

Click **Save Connector**.

![Name the connector and choose when to publish](/img/help/connectors/framer-api-key/step-12.png)

### 13. Confirm the connection

**Connection Successful!** appears, then ACME.BOT takes you back to **Connectors**, where the Framer connector is now listed.

![Connection successful](/img/help/connectors/framer-api-key/step-13.png)

![The Framer connector in the Connectors list](/img/help/connectors/framer-api-key/step-14.png)

## If the connection is rejected

- **The key is wrong or was revoked.** Framer won't show a key twice, so create a new one and reconnect.
- **The URL is a branch, or not a project URL.** Use the main project's address from the editor, starting with `https://framer.com/projects/`.
- **"This collection needs a field for …".** The collection is missing a Plain Text or Formatted Text field a post needs. Add it in Framer, then click **Re-check**.
- **The test item couldn't be added.** The key can read the project but not write to it. Create the key from an account that can edit the project.
- **Posts have no URL.** The collection has no CMS page. Add one (Pages → **+** → **New CMS page** → your collection → **Detail page**) and republish.

Framer's settings change from release to release. The labels here may shift, but the path (Settings → General → API keys → Add) stays the same.

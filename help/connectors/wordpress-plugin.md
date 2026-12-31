---
sidebar_position: 2
slug: /wordpress-plugin
title: WordPress Plugin
description: Connect your WordPress site to ACME.BOT with the ACME.BOT plugin.
covers: [CONN-007]
---

# Connect your WordPress site with the plugin

Install the ACME.BOT plugin on your site and link it to your account, so your posts can go straight to your blog.

- **Time:** about 5 minutes
- **You need:** an ACME.BOT account, and a WordPress login that can install plugins
- **You end up with:** your site in the Connectors list, ready to publish to

If you can't install plugins on your site, [use an application password](/wordpress-application-password) instead.

## Start in ACME.BOT

### 1. Create a connector

In the left menu, click **Connectors**. At the top right, click **Create Connector**.

### 2. Choose WordPress Plugin

Under **Connector Type**, choose **WordPress Plugin**, then click **Next**.

![The Connector Type form with WordPress Plugin chosen](/img/help/connect-wordpress/type.png)

### 3. Enter your site's address

Type the address of your site under **Website**, then click **Install Plugin in Wordpress**. Your site's plugin page opens. Log in to WordPress if it asks.

![The Website field, with the Install Plugin in Wordpress button](/img/help/connect-wordpress/website.png)

## Continue in WordPress

### 4. Install the plugin

Click **Install Now**. You may see a warning that the plugin hasn't been tested with your version of WordPress. We connected a site running WordPress 7.2 without problems.

![The plugin's page in WordPress, with the Install Now button](/img/help/connectors/wordpress-plugin/step-5.png)

### 5. Activate it

When the button changes to **Activate**, click it.

![The same page, with the Activate button](/img/help/connectors/wordpress-plugin/step-6.png)

### 6. Connect it to your account

The plugin's settings open. Click **CONNECT TO ACME BOT**. You go back to ACME.BOT. Log in if it asks.

![The plugin's settings, with the CONNECT TO ACME BOT button](/img/help/connectors/wordpress-plugin/step-7.png)

## Finish in ACME.BOT

### 7. Name the connector and save it

Type a name you'll recognize under **Connector Name**, and click **Save Connector**.

Your site is now in the Connectors list.

## When it goes wrong

- **A page on wordpress.org opens instead of your site.** ACME.BOT couldn't reach your site. Check the address you typed. If it's right, search for the ACME.BOT plugin under **Plugins**, **Add New** in WordPress and install it there.
- **"Sorry, you are not allowed to access this page."** Your WordPress login can't install plugins. Ask the site's administrator, or [use an application password](/wordpress-application-password).
- **The button says Active and you can't click it.** The plugin is already installed. In WordPress, open **Settings**, **Acme Bot**, and click **CONNECT TO ACME BOT** or **RECONNECT TO ACME BOT**.
- **ACME.BOT asks you to set up a content agent.** Your account is new. Enter your website and click **Create agent**. Then, in WordPress, open **Settings**, **Acme Bot**, and click **RECONNECT TO ACME BOT**.
- **"Failed to validate the details. Please try again!"** Check that the plugin is active in WordPress, then start again from step 1.

## What to do next

[Write and publish a blog post](/walkthroughs/create-content/write-and-publish-a-post).

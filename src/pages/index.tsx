import React from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import CategoryList from "@site/src/components/categoryList";

const GUIDES = [
  ["Connect WordPress with the plugin", "/wordpress-plugin"],
  ["Connect Shopify", "/how-to-create-shopify-api-key"],
  ["Connect Ghost", "/ghost-admin-api-key"],
  ["Connect Framer", "/framer-api-key"],
  ["Connect a GitHub repository", "/connectors/github"],
  ["Manage users and permissions", "/manage-users-and-permissions-for-agents"],
];

// The search window belongs to the top menu's button, so this opens that one.
function openSearch() {
  document.querySelector<HTMLButtonElement>(".navbar .DocSearch-Button")?.click();
}

export default function Index() {
  return (
    <Layout title="Help Center" description="Guides for setting up and using ACME.BOT.">
      <main className="home">
        <header className="home-hero">
          <h1>
            How can we <em>help</em>?
          </h1>
          <p>Connect your site, follow a walkthrough, or look up a setting.</p>
          <button type="button" className="home-search" onClick={openSearch}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5" />
            </svg>
            Search the docs
          </button>
        </header>
        <h2>Browse by topic</h2>
        <CategoryList />
        <h2>Common guides</h2>
        <ul className="home-guides">
          {GUIDES.map(([label, to]) => (
            <li key={to}>
              <Link to={to}>
                {label}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}

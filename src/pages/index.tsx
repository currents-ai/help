import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Layout from "@theme/Layout";
import CategoryList from "@site/src/components/categoryList";
import Starburst from "@site/src/components/starburst";

const PLATFORMS = [
  ["WordPress", "wordpress", "/wordpress-plugin"],
  ["Shopify", "shopify", "/how-to-create-shopify-api-key"],
  ["Ghost", "ghost", "/ghost-admin-api-key"],
  ["Framer", "framer", "/framer-api-key"],
  ["GitHub", "github", "/connectors/github"],
];

const STEPS = [
  ["Create a connector", "In ACME.BOT, open Resources, then Connectors, and click Create Connector."],
  ["Link your site", "Pick your platform, then install the plugin or paste the key it gives you."],
  ["Name it and save", "Your site shows up in the Connectors list, ready to publish to."],
];

// The search window belongs to the top menu's button, so this opens that one.
function openSearch() {
  document.querySelector<HTMLButtonElement>(".navbar .DocSearch-Button")?.click();
}

export default function Index() {
  const images = useBaseUrl("/img/");
  return (
    <Layout title="Help Center" description="Guides for setting up and using ACME.BOT.">
      <main className="home">
        <header className="home-hero">
          <div className="home-hero__text">
            <p className="eyebrow">help center</p>
            <h1>
              How can we <em>help</em>?
            </h1>
            <p className="lead">Connect your site, follow a walkthrough, or look up a setting.</p>
            <button type="button" className="home-search" onClick={openSearch}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5" />
              </svg>
              <span>Search the docs</span>
              <b>Search</b>
            </button>
          </div>
          <div className="home-hero__art">
            <Starburst />
            <img src={`${images}mascot.svg`} alt="" width="264" height="264" />
          </div>
        </header>

        <nav className="home-platforms" aria-label="Connect your site">
          <p className="eyebrow">connect your site</p>
          {PLATFORMS.map(([name, logo, to]) => (
            <Link key={to} to={to}>
              <img className={`logo-${logo}`} src={`${images}platforms/${logo}.svg`} alt="" width="28" height="28" />
              {name}
            </Link>
          ))}
        </nav>

        <section>
          <div className="home-heading">
            <div>
              <p className="eyebrow">browse by topic</p>
              <h2>Find the right guide.</h2>
            </div>
            <p className="lead">Look up one setting, or follow a task from the first click to the last.</p>
          </div>
          <CategoryList />
        </section>

        <section>
          <div className="home-heading">
            <div>
              <p className="eyebrow">start here</p>
              <h2>Connect your site in 3 steps.</h2>
            </div>
            <p className="lead">
              Every platform follows the same path. <Link to="/connectors">See all connectors →</Link>
            </p>
          </div>
          <ol className="home-steps">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="home-steps__number" aria-hidden="true">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="home-band">
          <div>
            <h2>Still stuck? Ask a human.</h2>
            <p>Tell us what you were trying to do and what happened instead.</p>
            <a className="acme-button" href="https://acme.bot/contact">
              Contact us <span aria-hidden="true">→</span>
            </a>
          </div>
          <img src={`${images}mascot-love.svg`} alt="" width="200" height="200" />
        </section>
      </main>
    </Layout>
  );
}

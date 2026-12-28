import React from "react"
import Link from "@docusaurus/Link"
import useDocusaurusContext from "@docusaurus/useDocusaurusContext"
import categoryData from "./categoryData.json"

const ICONS = {
  plug: "M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0V8Zm6 9v4",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9v-1a6 6 0 0 1 12 0v1M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14a6 6 0 0 1 3 5v1",
  steps: "M10 6h11M10 12h11M10 18h11M3 6l1.5 1.5L7 4.5M3 12l1.5 1.5L7 10.5M3 18l1.5 1.5L7 16.5",
  audit: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5M8 11.5l2 2 4-4.5",
  page: "M6 3h8l4 4v14H6V3Zm8 0v4h4",
}

export default function Home() {
  const { globalData } = useDocusaurusContext()

  const { default: helpDocs, ...otherDocs } =
    globalData["docusaurus-plugin-content-docs"]

  // One card per folder in help/, then one per separate docs section.
  const mainCategories = [
    ...categorizeRootArticles(helpDocs.versions[0].docs),
    ...Object.entries(otherDocs).map(([id, section]) => ({
      id,
      header: id,
      subheader: `Articles about ${id}`,
      path: section.path,
      // Automatic folder pages are listed too, with ids that start with "/".
      count: section.versions[0].docs.filter((doc) => !doc.id.startsWith("/")).length,
      ...categoryData[id],
    })),
  ]

  return (
    <div className="home-sections">
      {mainCategories.map((category) => (
        <Link key={category.id} className="home-card" to={category.path}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d={ICONS[category.icon] || ICONS.page} />
          </svg>
          <strong>{category.header}</strong>
          <span>{category.subheader}</span>
          <small>{category.count} articles</small>
        </Link>
      ))}
    </div>
  )

  function categorizeRootArticles(articles) {
    // Extract unique root categories from the articles
    const rootCategories = [...new Set(articles.map(article => article.id.split('/')[0]))];

    // Initialize a count object for each root category
    const categoryCounts = rootCategories.reduce((acc, category) => {
        acc[category] = 0;
        return acc;
    }, {});

    // Count the articles in each category
    articles.forEach(article => {
        const category = article.id.split('/')[0];
        if (rootCategories.includes(category)) {
            categoryCounts[category]++;
        }
    });

    // Map the counts to an array of objects in the desired format
    return rootCategories.map(category => ({
        id: category,
        header: category.charAt(0).toUpperCase() + category.slice(1),
        subheader: `Articles about ${category}`,
        path: `/${category}`,
        count: categoryCounts[category],
        ...(category in categoryData && categoryData[category]),
    }));
  }

}

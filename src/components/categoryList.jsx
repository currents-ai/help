import React from "react"
import Link from "@docusaurus/Link"
import { useAllDocsData } from "@docusaurus/plugin-content-docs/client"
import { DEFAULT_THEME, sections } from "@site/sections"

const ICONS = {
  plug: "M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0V8Zm6 9v4",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9v-1a6 6 0 0 1 12 0v1M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14a6 6 0 0 1 3 5v1",
  steps: "M10 6h11M10 12h11M10 18h11M3 6l1.5 1.5L7 4.5M3 12l1.5 1.5L7 10.5M3 18l1.5 1.5L7 16.5",
  audit: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5M8 11.5l2 2 4-4.5",
  page: "M6 3h8l4 4v14H6V3Zm8 0v4h4",
}

/** A section's cards: one for the whole section, or one per subfolder. */
function cardsFor(section, data) {
  // Automatic folder pages are listed too, with ids that start with "/".
  const docs = data.versions[0].docs.filter((doc) => !doc.id.startsWith("/"))
  if (section.card) return [{ ...section.card, path: data.path, count: docs.length }]

  const folders = [...new Set(docs.filter((doc) => doc.id.includes("/")).map((doc) => doc.id.split("/")[0]))]
  return folders.map((folder) => {
    const inFolder = docs.filter((doc) => doc.id.startsWith(`${folder}/`))
    const landing = inFolder.find((doc) => doc.id === `${folder}/index`) ?? inFolder[0]
    const title = (folder[0].toUpperCase() + folder.slice(1)).replace(/-/g, " ")
    return { title, icon: "page", ...section.folderCards?.[folder], path: landing.path, count: inFolder.length }
  })
}

/** The home page cards, from sections.ts. */
export default function CategoryList() {
  const allDocs = useAllDocsData()
  return (
    <div className="home-sections">
      {sections.flatMap((section) =>
        cardsFor(section, allDocs[section.id]).map((card) => (
          // A section with its own theme gets a card in that theme's colour.
          <Link
            key={card.path}
            className={section.theme === DEFAULT_THEME ? "home-card" : "home-card home-card--filled"}
            data-docs-theme={section.theme}
            to={card.path}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={ICONS[card.icon]} />
            </svg>
            <small>{card.count} articles</small>
            <strong>{card.title}</strong>
            {card.text && <span>{card.text}</span>}
            <span className="cell-arrow" aria-hidden="true">→</span>
          </Link>
        ))
      )}
    </div>
  )
}

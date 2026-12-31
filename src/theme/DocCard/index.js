// Replaces the default card, which puts an emoji before every title.
import React from "react"
import Link from "@docusaurus/Link"
import { findFirstSidebarItemLink, useDocById } from "@docusaurus/theme-common/internal"

export default function DocCard({ item }) {
  const doc = useDocById(item.docId ?? undefined)
  const isCategory = item.type === "category"
  const href = isCategory ? findFirstSidebarItemLink(item) : item.href
  if (!href) return null
  const count = isCategory && `${item.items.length} ${item.items.length === 1 ? "page" : "pages"}`
  return (
    <Link className="doc-cell" to={href}>
      <strong>{item.label}</strong>
      <span>{item.description ?? doc?.description ?? count}</span>
      <span className="cell-arrow" aria-hidden="true">→</span>
    </Link>
  )
}

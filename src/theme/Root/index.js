// Wraps every page, to put the current section's theme on <html>.
import React from "react"
import Head from "@docusaurus/Head"
import { useActivePlugin } from "@docusaurus/plugin-content-docs/client"
import { DEFAULT_THEME, sections } from "@site/sections"

export default function Root({ children }) {
  const id = useActivePlugin()?.pluginId
  const theme = sections.find((section) => section.id === id)?.theme ?? DEFAULT_THEME
  return (
    <>
      <Head>
        <html data-docs-theme={theme} />
      </Head>
      {children}
    </>
  )
}

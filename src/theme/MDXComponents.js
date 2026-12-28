// Blocks any .md page can use without importing them.
import React from "react"
import MDXComponents from "@theme-original/MDXComponents"
import DocCardList from "@theme/DocCardList"
import Heading from "@theme/Heading"
import { useDocsSidebar } from "@docusaurus/theme-common/internal"
import { useLocation } from "@docusaurus/router"
import { Steps, WalkthroughIntro } from "@site/src/components/walkthrough"

/** Turns a "### 1. Open settings" heading into a large number beside its title. */
function StepHeading(props) {
  const [first, ...rest] = React.Children.toArray(props.children)
  const match = typeof first === "string" && first.match(/^(\d+)\.\s+(.*)$/s)
  if (!match) return <Heading as="h3" {...props} />
  return (
    <Heading as="h3" {...props} className="step-heading">
      <span className="step-heading__number">{match[1]}<span className="step-heading__dot">. </span></span>
      <span>{match[2]}{rest}</span>
    </Heading>
  )
}

/** Cards for everything else in this section's side menu. For a section's landing page. */
function SectionCards() {
  const { pathname } = useLocation()
  const trim = (path) => path?.replace(/\/$/, "")
  const items = useDocsSidebar().items.filter((item) => trim(item.href) !== trim(pathname))
  return <DocCardList items={items} />
}

export default { ...MDXComponents, h3: StepHeading, SectionCards, Steps, WalkthroughIntro }

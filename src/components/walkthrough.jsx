import React from "react"

/** Summary box for the top of a walkthrough, with a button that opens the product. */
export function WalkthroughIntro({ time, need, href, action = "Open ACME.BOT" }) {
  return (
    <div className="walkthrough-intro">
      <dl>
        {time && (
          <div>
            <dt>Time</dt>
            <dd>{time}</dd>
          </div>
        )}
        {need && (
          <div>
            <dt>You need</dt>
            <dd>{need}</dd>
          </div>
        )}
      </dl>
      {href && (
        <a className="acme-button" href={href} target="_blank" rel="noopener">
          {action} <span aria-hidden="true">→</span>
        </a>
      )}
    </div>
  )
}

/** Numbers each `##` heading inside it. Headings stay Markdown, so "On this page" lists them. */
export function Steps({ children }) {
  return <div className="steps">{children}</div>
}

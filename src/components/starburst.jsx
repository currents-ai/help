import React from "react"

const COLORS = ["#fff", "#fff", "#5cc6df", "#fff", "#e67fc8", "#fff", "#249fbd"]

// Fixed maths, not Math.random(), so the server and the browser draw the same rays.
const RAYS = Array.from({ length: 56 }, (_, i) => {
  const angle = (i / 56) * Math.PI * 2 + (i % 3) * 0.03
  const start = 120 + ((i * 37) % 70)
  const point = (radius) => [Math.cos(angle) * radius, Math.sin(angle) * radius].map((n) => n.toFixed(1))
  const [x1, y1] = point(start)
  const [x2, y2] = point(620)
  return {
    x1, y1, x2, y2,
    stroke: COLORS[i % COLORS.length],
    strokeWidth: 3 + (i % 3) * 2,
    strokeDasharray: `${14 + ((i * 13) % 34)} ${10 + ((i * 7) % 22)} 6 ${18 + ((i * 11) % 30)}`,
    opacity: 0.45 + ((i * 17) % 50) / 100,
  }
})

/** The pixel rays from acme.bot's intro video. */
export default function Starburst() {
  return (
    <svg className="starburst" viewBox="-300 -300 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {RAYS.map((ray, i) => <line key={i} {...ray} />)}
    </svg>
  )
}

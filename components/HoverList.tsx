"use client"

import { useRef, useState } from "react"
import { asset, type Item } from "@/lib/data"
import { sfx } from "@/lib/sound"
import { showPreview } from "@/components/Garden"

// keep "pre-seed" / "first-aid" from splitting across lines on narrow screens
const noBreakHyphens = (t: string) => t.replace(/(\w)-(\w)/g, "$1‑$2")

type Spot = { i: number; top: number; height: number }

// A list of rows with one shared highlight that slides between hovered rows.
// Hovering with a mouse also hangs that project's site on the garden's sign.
export function HoverList({ items }: { items: Item[] }) {
  const [spot, setSpot] = useState<Spot | null>(null)
  const [snap, setSnap] = useState(true) // first highlight appears in place instead of sliding from the top
  const last = useRef<Spot | null>(null)

  const show = (i: number, el: HTMLElement) => {
    setSnap(last.current === null)
    const next = { i, top: el.offsetTop, height: el.offsetHeight }
    last.current = next
    setSpot(next)
  }
  const hide = () => {
    last.current = null
    setSpot(null)
    showPreview(null)
  }

  const s = spot ?? { i: -1, top: 0, height: 0 }

  return (
    <div className="items" onPointerLeave={hide}>
      <span
        className={`hl${spot ? " on" : ""}${snap ? " snap" : ""}`}
        style={{ translate: `0 ${s.top}px`, height: s.height }}
        aria-hidden="true"
      />

      {items.map((item, i) => (
        <a
          key={item.name}
          className="item"
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return
            show(i, e.currentTarget)
            showPreview(item.preview ? asset(item.preview) : null)
            sfx.hover()
          }}
          onFocus={(e) => show(i, e.currentTarget)}
          onBlur={hide}
        >
          {item.logo ? (
            <img className="logo" src={asset(item.logo)} alt="" width={40} height={40} loading="lazy" decoding="async" />
          ) : (
            <span className="logo blank">{item.name[0]}</span>
          )}
          <span>
            <span className="item-head">
              <span className="item-name">{item.name}</span>
              {item.role && <span className="role">{item.role}</span>}
            </span>
            <span className="desc">{noBreakHyphens(item.description)}</span>
          </span>
        </a>
      ))}
    </div>
  )
}

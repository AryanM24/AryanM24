"use client"

import { useState } from "react"

// Renders `visible` always, `hidden` behind a show more/less toggle.
// `sign` shows next to the toggle once expanded (e.g. "– Aryan").
export function More({
  visible,
  hidden,
  more,
  less = "show less",
  sign,
}: {
  visible: React.ReactNode
  hidden: React.ReactNode
  more: string
  less?: string
  sign?: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      {visible}
      {open && <div className="more-body">{hidden}</div>}
      <p className="toggle-row">
        {open && sign}
        <button type="button" className="toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? less : more}
        </button>
      </p>
    </>
  )
}

"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { profile, ships, asset } from "@/lib/data"

type Cmd = { label: string; group: string; run: () => void; hint?: string }

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))

export function Palette() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const [toast, setToast] = useState<string | null>(null)

  const flash = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 1600)
  }

  const commands: Cmd[] = useMemo(() => {
    const go = (hash: string) => () => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" })
    const open = (href: string) => () => window.open(href, "_blank", "noopener")
    const copyEmail = () => navigator.clipboard.writeText(profile.email).then(() => flash("Email copied"))
    return [
      { group: "Go", label: "Work", run: go("#work") },
      { group: "Go", label: "About", run: go("#about") },
      { group: "Go", label: "Contact", run: go("#contact") },
      { group: "Go", label: "Brand kit", run: () => (window.location.href = asset("/brand/")) },
      ...ships.map((s) => ({ group: "Ship", label: s.name, run: go(`#${s.id}`) })),
      { group: "Do", label: "Copy email", run: copyEmail, hint: "E" },
      { group: "Do", label: "Open GitHub", run: open(profile.links.github), hint: "G" },
      { group: "Do", label: "Open LinkedIn", run: open(profile.links.linkedin) },
    ]
  }, [])

  const results = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase().trim()))

  const show = () => {
    setQuery("")
    setActive(0)
    dialog.current?.showModal()
  }

  const pick = (c?: Cmd) => {
    if (!c) return
    dialog.current?.close()
    c.run()
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        dialog.current?.open ? dialog.current.close() : show()
        return
      }
      if (dialog.current?.open || isTyping(e.target) || e.metaKey || e.ctrlKey || e.altKey) return
      const key = e.key.toLowerCase()
      if (key === "/") {
        e.preventDefault()
        show()
      } else if (key === "e") {
        commands.find((c) => c.hint === "E")?.run()
      } else if (key === "g") {
        commands.find((c) => c.hint === "G")?.run()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [commands])

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === "Enter") {
      e.preventDefault()
      pick(results[active])
    }
  }

  return (
    <>
      <button className="kbd-btn" onClick={show} aria-label="Open command menu">
        <span className="hide-sm">Jump to</span>
        <span className="kbd">⌘K</span>
      </button>

      <dialog
        ref={dialog}
        className="palette"
        aria-label="Command menu"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={onListKey}
          placeholder="Search"
          aria-label="Search commands"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[active] ? `cmd-${active}` : undefined}
        />
        <ul id="palette-list" role="listbox">
          {results.map((c, i) => (
            <li key={c.group + c.label}>
              <button
                id={`cmd-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => pick(c)}
              >
                <span>{c.label}</span>
                <span className="group">{c.hint ? <span className="kbd">{c.hint}</span> : c.group}</span>
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="empty">Nothing matches “{query}”</li>}
        </ul>
      </dialog>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  )
}

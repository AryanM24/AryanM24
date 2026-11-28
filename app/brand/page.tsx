import type { Metadata } from "next"
import { profile, asset } from "@/lib/data"
import { Mark } from "@/components/Mark"

export const metadata: Metadata = { title: "Brand kit" }

const colors = [
  { name: "Ink", v: "oklch(.145 .004 60)", bg: "var(--ink-0)", fg: "var(--text)" },
  { name: "Paper", v: "oklch(.95 .008 80)", bg: "var(--text)", fg: "var(--ink-0)" },
  { name: "Launch", v: "oklch(.70 .19 42)", bg: "var(--accent)", fg: "var(--accent-ink)" },
  { name: "Live", v: "oklch(.78 .14 150)", bg: "var(--live)", fg: "var(--ink-0)" },
]

export default function Brand() {
  return (
    <main className="wrap bk">
      <div className="bk-head">
        <h1>Brand kit</h1>
        <a href={asset("/")} className="muted" style={{ fontSize: 14 }}>
          ← {profile.handle}
        </a>
      </div>

      <div className="bk-grid">
        {/* 01 cover */}
        <section className="panel">
          <span className="wordmark">
            <Mark size={36} />
            aryan mittal
          </span>
          <span className="n">01 · Mark</span>
        </section>

        {/* 02 construction */}
        <section className="panel">
          <svg viewBox="0 0 240 180" width="100%" aria-label="Mark construction: a deploy caret with a build cursor as its crossbar">
            <g stroke="var(--line-strong)" strokeWidth="1">
              {[30, 60, 90, 120, 150].map((y) => (
                <line key={y} x1="0" x2="240" y1={y} y2={y} />
              ))}
              {[45, 90, 120, 150, 195].map((x) => (
                <line key={x} y1="0" y2="180" x1={x} x2={x} />
              ))}
            </g>
            <path d="M75 150 120 30l45 120" fill="none" stroke="var(--text)" strokeWidth="14" />
            <rect x="102" y="96" width="36" height="21" fill="var(--accent)" />
            <g fontFamily="var(--font-mono)" fontSize="9" fill="var(--text-3)">
              <text x="168" y="40">^ deploy</text>
              <text x="146" y="110">_ build</text>
            </g>
          </svg>
          <span className="n">02 · Caret + cursor = A</span>
        </section>

        {/* 03 digital */}
        <section className="panel">
          <div className="browser">
            <div className="browser-bar">
              <i />
              <i />
              <i />
              <span className="url">aryanm24.github.io</span>
            </div>
            <div className="browser-body">
              <span className="status-label">
                <span className="dot live" /> shipping
              </span>
              <span style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                I build products and ship them<span style={{ color: "var(--accent)" }}>.</span>
              </span>
            </div>
          </div>
          <span className="n">03 · Web</span>
        </section>

        {/* 04 essence */}
        <section className="panel orange">
          <p className="essence">
            Idea to prod,
            <br />
            on repeat
          </p>
          <span className="n">04 · Essence</span>
        </section>

        {/* 05 color */}
        <section className="panel">
          <div className="swatches">
            {colors.map((c) => (
              <div key={c.name} className="swatch" style={{ background: c.bg, color: c.fg }}>
                <strong style={{ fontWeight: 500 }}>{c.name}</strong>
                {c.v}
              </div>
            ))}
          </div>
          <span className="n">05 · Color, one accent only</span>
        </section>

        {/* 06 type */}
        <section className="panel">
          <div className="specimen">
            <span className="big">Aa</span>
            <span style={{ fontSize: 20, fontWeight: 500, letterSpacing: "-0.02em" }}>Geist, 400 and 500</span>
            <span className="mono" style={{ color: "var(--text-2)", fontSize: 13 }}>
              Geist Mono → hashes, dates, keys
            </span>
          </div>
          <span className="n">06 · Type</span>
        </section>

        {/* 07 physical */}
        <section className="panel paper">
          <div className="card-ph">
            <Mark size={24} />
            <div>
              <div style={{ fontWeight: 500 }}>{profile.name}</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--text-3)" }}>
                github.com/{profile.handle}
              </div>
            </div>
          </div>
          <span className="n">07 · Card</span>
        </section>

        {/* 08 voice */}
        <section className="panel">
          <div className="voice">
            <div>
              <span style={{ color: "var(--live)" }}>Do</span>
              <span>Name the thing, the number, the result</span>
            </div>
            <div>
              <span style={{ color: "var(--live)" }}>Do</span>
              <span>Short sentences. Lowercase is fine in the wordmark</span>
            </div>
            <div>
              <span style={{ color: "var(--accent)" }}>Skip</span>
              <span className="muted">Passionate, enthusiast, emojis, exclamation marks</span>
            </div>
            <div>
              <span style={{ color: "var(--accent)" }}>Skip</span>
              <span className="muted">Gradients, glows, rainbow badges</span>
            </div>
          </div>
          <span className="n">08 · Voice</span>
        </section>

        {/* 09 system */}
        <section className="panel">
          <div className="parts">
            <div className="parts-row">
              <span className="btn btn-primary">Primary</span>
              <span className="btn btn-ghost">Ghost</span>
            </div>
            <div className="parts-row">
              <span className="kbd">⌘K</span>
              <span className="kbd">E</span>
              <span className="kbd">G</span>
              <span className="mono" style={{ color: "var(--accent)", fontSize: 13 }}>
                a3f9c21
              </span>
            </div>
            <div className="parts-row">
              <span className="status-label">
                <span className="dot live" /> Live
              </span>
              <span className="status-label">
                <span className="dot building" /> Building
              </span>
              <span className="status-label">
                <span className="dot archived" /> Archived
              </span>
            </div>
          </div>
          <span className="n">09 · Components</span>
        </section>
      </div>
    </main>
  )
}

import { profile, now, ships, roles, education, research, asset, type Ship } from "@/lib/data"
import { shortHash } from "@/lib/hash"
import { Mark, ArrowUpRight } from "@/components/Mark"
import { Palette } from "@/components/Palette"

const statusText = { live: "Live", building: "Building", archived: "Archived" } as const

function Links({ ship }: { ship: Ship }) {
  return (
    <div className="links">
      {ship.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
          {l.label} <ArrowUpRight />
        </a>
      ))}
    </div>
  )
}

function Status({ status }: { status: Ship["status"] }) {
  return (
    <span className="status-label">
      <span className={`dot ${status}`} />
      {statusText[status]}
    </span>
  )
}

function Featured({ ship }: { ship: Ship }) {
  const m = ship.media!
  return (
    <article className="card" id={ship.id}>
      <div className={`card-media ${m.shape}`}>
        {m.type === "video" ? (
          <video src={asset(m.src)} poster={m.poster && asset(m.poster)} autoPlay muted loop playsInline preload="metadata" aria-label={m.alt} />
        ) : (
          <img src={asset(m.src)} alt={m.alt} loading="lazy" decoding="async" />
        )}
      </div>
      <div className="card-body">
        <div className="card-title">
          <h3>{ship.name}</h3>
          <Status status={ship.status} />
        </div>
        <span className="mono muted" style={{ fontSize: 12 }}>
          {shortHash(ship.id)} · {ship.role}
        </span>
        <p>{ship.blurb}</p>
        {ship.proof && <span className="proof">{ship.proof}</span>}
        <Links ship={ship} />
      </div>
    </article>
  )
}

export default function Home() {
  const featured = ships.filter((s) => s.media)
  const rest = ships.filter((s) => !s.media)

  return (
    <>
      <a href="#work" className="skip">
        Skip to work
      </a>

      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand" aria-label={`${profile.name}, home`}>
            <Mark />
            {profile.handle}
          </a>
          <nav className="nav-links" aria-label="Main">
            <a href="#work">Work</a>
            <a href="#about" className="hide-sm">
              About
            </a>
            <a href="#contact" className="hide-sm">
              Contact
            </a>
            <Palette />
          </nav>
        </div>
      </header>

      <main id="top" className="wrap">
        <section className="hero">
          <div className="enter">
            <span className="eyebrow">
              <span className="dot live" />
              {profile.name}, shipping from {profile.location}
            </span>
            <h1>
              {profile.headline}
              <span className="accent">.</span>
            </h1>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="btn btn-primary" href="#work">
                See what I shipped
              </a>
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                Email me
              </a>
            </div>
            <div className="stats">
              <div className="stat">
                <b>{ships.filter((s) => s.status === "live").length}</b>
                <span>products live</span>
              </div>
              <div className="stat">
                <b>$5K+</b>
                <span>raised for charity</span>
              </div>
              <div className="stat">
                <b>$1.5K+</b>
                <span>pre-seed for AidSnap</span>
              </div>
            </div>
          </div>

          <div className="log enter" aria-label="Ship log">
            <div className="log-bar">
              <i />
              <i />
              <i />
              <span className="title mono">~/aryan — ships</span>
            </div>
            <div className="log-body">
              <div className="log-cmd">
                <span className="prompt">$</span> git log --ships --oneline
              </div>
              {ships.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="log-row">
                  <span className="hash">{shortHash(s.id)}</span>
                  <span className={`dot ${s.status}`} aria-label={statusText[s.status]} />
                  <span className="name">{s.name}</span>
                  <span className="role">{s.role}</span>
                </a>
              ))}
              <div className="log-cmd" style={{ paddingTop: 12 }}>
                <span className="prompt">$</span> next
                <span className="log-cursor" />
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="section-head">
            <h2>Work</h2>
            <span className="meta muted">{ships.length} ships and counting</span>
          </div>
          <div className="featured">
            {featured.map((s) => (
              <Featured key={s.id} ship={s} />
            ))}
          </div>
          <div className="rows">
            {rest.map((s) => (
              <article className="row" id={s.id} key={s.id}>
                <span className="mono muted" style={{ fontSize: 12 }}>
                  {shortHash(s.id)}
                </span>
                <div>
                  <h3>{s.name}</h3>
                  <span className="role">{s.role}</span>
                </div>
                <div>
                  <p>{s.blurb}</p>
                  {s.proof && <span className="proof">{s.proof}</span>}
                </div>
                <Links ship={s} />
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-head">
            <h2>About</h2>
          </div>
          <div className="about">
            <div>
              <h3>Now</h3>
              <ul className="list now">
                {now.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Roles</h3>
              <ul className="list">
                {roles.map((r) => (
                  <li key={r.org}>
                    <span>
                      <strong>{r.org}</strong> · {r.title}
                    </span>
                    <span className="mono muted" style={{ fontSize: 13 }}>
                      {r.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>School and research</h3>
              <ul className="list">
                <li>
                  <strong>{education.school}</strong>
                  <span className="mono muted" style={{ fontSize: 13 }}>
                    {education.period}
                  </span>
                </li>
                {research.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <div className="tags">
                {education.notes.map((n) => (
                  <span className="tag" key={n}>
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>
            Building something? Let&apos;s talk<span style={{ color: "var(--accent)" }}>.</span>
          </h2>
          <div className="actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight />
            </a>
            <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight />
            </a>
          </div>
        </section>

        <footer className="footer">
          <span>
            © {new Date().getFullYear()} {profile.name} · <a href={asset("/brand/")}>Brand kit</a>
          </span>
          <span className="keys">
            <span>
              <span className="kbd">⌘K</span> jump
            </span>
            <span>
              <span className="kbd">E</span> copy email
            </span>
            <span>
              <span className="kbd">G</span> GitHub
            </span>
          </span>
        </footer>
      </main>
    </>
  )
}

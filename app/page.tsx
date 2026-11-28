import { profile, intro, introVisible, experiences, projects, research, showFirst, asset, type Item } from "@/lib/data"
import { More } from "@/components/More"
import { Dots } from "@/components/Dots"

// "**word**" -> <strong>word</strong>
const rich = (text: string) =>
  text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

// keep "pre-seed" / "first-aid" from splitting across lines on narrow screens
const noBreakHyphens = (t: string) => t.replace(/(\w)-(\w)/g, "$1\u2011$2")

function Entry({ item }: { item: Item }) {
  return (
    <a className="item" href={item.href} target="_blank" rel="noopener noreferrer">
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
  )
}

function List({ title, items }: { title: string; items: Item[] }) {
  const head = items.slice(0, showFirst)
  const tail = items.slice(showFirst)
  const render = (list: Item[]) => (
    <div className="items">
      {list.map((it) => (
        <Entry key={it.name} item={it} />
      ))}
    </div>
  )
  return (
    <section className="section">
      <h2>{title}</h2>
      {tail.length ? <More visible={render(head)} hidden={render(tail)} more={`show ${tail.length} more`} /> : render(head)}
    </section>
  )
}

const icon = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, "aria-hidden": true } as const

export default function Home() {
  const first = intro.slice(0, introVisible)
  const rest = intro.slice(introVisible)
  const paras = (list: string[]) => list.map((p) => <p key={p}>{rich(p)}</p>)

  return (
    <>
      <Dots />
      <main className="page">
        <header className="head">
          <h1 aria-label={profile.name}>
            {/* the caret mark stands in for the A */}
            <svg className="mark" viewBox="3.6 3.5 16.8 16.5" aria-hidden="true">
              <path d="M4.5 20 12 4l7.5 16" fill="none" stroke="currentColor" strokeWidth="2.4" />
              <rect x="9" y="13" width="6" height="3" fill="var(--accent)" />
            </svg>
            <span aria-hidden="true">{profile.name.slice(1)}</span>
          </h1>
        </header>

        <div className="intro">
          <More visible={paras(first)} hidden={paras(rest)} more="show more" sign={<span>– Aryan</span>} />
        </div>

        <List title="Experiences" items={experiences} />
        <List title="Projects" items={projects} />

        <section className="section">
          <h2>Research</h2>
          <div className="rows">
            {research.map((r) => (
              <div className="row" key={r.title}>
                {r.href ? (
                  <a href={r.href} target="_blank" rel="noopener noreferrer">
                    {r.title}
                  </a>
                ) : (
                  <span>{r.title}</span>
                )}
                {r.date && <span className="date">{r.date}</span>}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="foot">
        <a href={`mailto:${profile.email}`} aria-label="Email">
          <svg {...icon}>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <svg {...icon}>
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
          </svg>
        </a>
        <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <svg {...icon}>
            <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
          </svg>
        </a>
      </footer>
    </>
  )
}

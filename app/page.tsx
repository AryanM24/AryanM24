import { profile, intro, introVisible, experiences, projects, research, showFirst, type Item } from "@/lib/data"
import { More } from "@/components/More"
import { HoverList } from "@/components/HoverList"
import { Garden } from "@/components/Garden"
import { SoundFx } from "@/components/SoundFx"

// "**word**" -> <strong>word</strong>
const rich = (text: string) =>
  text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

function List({ title, items }: { title: string; items: Item[] }) {
  const head = items.slice(0, showFirst)
  const tail = items.slice(showFirst)
  const render = (list: Item[]) => <HoverList items={list} />
  return (
    <section className="section">
      <h2>{title}</h2>
      {tail.length ? <More visible={render(head)} hidden={render(tail)} more={`show ${tail.length} more`} /> : render(head)}
    </section>
  )
}

export default function Home() {
  const first = intro.slice(0, introVisible)
  const rest = intro.slice(introVisible)
  const paras = (list: string[]) => list.map((p) => <p key={p}>{rich(p)}</p>)

  return (
    <div className="layout">
      <SoundFx />
      <aside className="garden-col" aria-label="A pixel bamboo garden where Aryan's panda lives">
        <Garden />
      </aside>

      <main className="info">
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
    </div>
  )
}

// The only file you need to touch to update the site.

export const profile = {
  name: "Aryan Mittal",
  email: "aryan.raj.mittal@gmail.com",
  links: {
    github: "https://github.com/AryanM24",
    linkedin: "https://www.linkedin.com/in/aryan-mittal11/",
  },
}

// Intro paragraphs. Wrap words in **double asterisks** to highlight them.
// The first `introVisible` paragraphs show by default, the rest sit behind "show more".
export const intro = [
  "Hey, I'm Aryan",
  "Most of my time right now goes to **Drift**, where I'm a founding engineer. It's a personal agent you text. It remembers what you tell it, works inside the apps you already use, and writes back when you message it",
  "The first thing I built that people actually relied on was an inventory app for my **robotics team**. Forty-something people pulling from the same bins meant tools vanished every week. After the app, they stopped vanishing, and I've been chasing that feeling since. It's how **AidSnap**, **KODA Finance** and **Folio** happened",
  "Outside of code, a friend and I DJ sweet sixteens, which is mostly the skill of noticing a dance floor is dying before anyone else does. I also play guitar, mostly to wind down after a long day of building",
  "This summer I was at **Rutgers WINLAB** measuring when a city-scale AI agent is confident and wrong, and now I lead a team testing how AI agents in schools get hijacked by instructions hidden inside documents",
  "If you're building something, or you know a song that saves a dead dance floor, my email's at the bottom",
]
export const introVisible = 2

export type Item = {
  name: string
  role?: string
  description: string
  href: string
  logo?: string // URL or a path under /public
}

export const experiences: Item[] = [
  {
    name: "Drift",
    role: "Founding Engineer",
    description: "a proactive, private personal agent you can text. it remembers what you tell it and works across the apps you already use",
    href: "https://www.usedrift.us",
    logo: "/media/logos/drift.webp",
  },
]

export const projects: Item[] = [
  {
    name: "AidSnap",
    role: "Co-Founder & CTO",
    description: "ai first-aid guidance, $1.5k+ pre-seed",
    href: "https://www.aidsnap.com",
    logo: "/media/logos/aidsnap.webp",
  },
  {
    name: "KODA Finance",
    description: "personal wealth management and investment tracking",
    href: "https://www.kodafinance.com",
    logo: "/media/logos/koda.webp",
  },
  {
    name: "Folio",
    description: "every file you edit in one native mac app, open source",
    href: "https://folio-kappa-lac.vercel.app",
    logo: "/media/logos/folio.webp",
  },
]

// Shows `showFirst` items per list, the rest behind "show N more"
export const showFirst = 4

export const research = [
  {
    title: "Rutgers CS3 CityOS: GroundingEval at Scale",
    href: "https://ortiz.rutgers.edu/blog/winlab-summer-2026-cs3/",
    date: "",
  },
  {
    title: "EDUinject: Indirect Prompt Injection in Staged AI Agents for School Administration",
    href: "https://github.com/AryanM24/njccic-agent-injection",
    date: "",
  },
]

export const asset = (p: string) => (p.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}` : p)

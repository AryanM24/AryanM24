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
  "I started coding on my elementary school iPad, making **Scratch** games that mostly didn't work. One had a cat that was supposed to jump and instead fell through the floor every time. I showed it to everyone anyway. I still do that with everything I make, broken or not",
  "The best stuff I've built started with **friends** saying “wait, what if” and not letting it go. I like being around people who want to point tech at something that actually matters to someone, like a person figuring out first aid in a panic or a family trying to understand their money. That's how **AidSnap** and **KODA Finance** started",
  "I also love going places I've never been. **Hong Kong** and **Thailand** are next on the list, and my only real plan is to eat everything I can't pronounce and walk until my phone dies",
  "If you want to build something together, the panda in the garden has my links. He might be eating. He might be asleep",
]
export const introVisible = 2

export type Item = {
  name: string
  role?: string
  description: string
  href: string
  logo?: string // URL or a path under /public
  preview?: string // screenshot shown on hover (desktop), path under /public
}

export const experiences: Item[] = [
  {
    name: "Drift",
    role: "Founding Engineer",
    description: "a proactive, private personal agent you can text. it remembers what you tell it and works across the apps you already use",
    href: "https://www.usedrift.us",
    logo: "/media/logos/drift.webp",
    preview: "/media/previews/drift.webp",
  },
]

export const projects: Item[] = [
  {
    name: "AidSnap",
    role: "Co-Founder & CTO",
    description: "ai first-aid guidance, $1.5k+ pre-seed",
    href: "https://www.aidsnap.com",
    logo: "/media/logos/aidsnap.webp",
    preview: "/media/previews/aidsnap.webp",
  },
  {
    name: "KODA Finance",
    description: "personal wealth management and investment tracking",
    href: "https://www.kodafinance.com",
    logo: "/media/logos/koda.webp",
    preview: "/media/previews/koda.webp",
  },
  {
    name: "Folio",
    description: "every file you edit in one native mac app, open source",
    href: "https://folio-kappa-lac.vercel.app",
    logo: "/media/logos/folio.webp",
    preview: "/media/previews/folio.webp",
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

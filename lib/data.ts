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
  "I'm the CTO of **AidSnap**, an AI assistant for first-aid guidance",
  "I like taking an idea all the way to something people can actually use. That's how **Drift**, **Folio**, **KODA Finance** and **Mittal Tutoring** happened, and it's how the next thing will happen too",
  "Outside of building, I'm on **FRC**, in business club and the finance club, and always down to talk about AI, fintech or whatever you're working on",
  "I'm in the  and want to keep building things that **reach a lot of people**",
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
    name: "Mittal Tutoring",
    role: "Founder",
    description: "project-based python lessons, $3k+ revenue",
    href: "https://mittaltutoring.vercel.app",
    logo: "/media/logos/mittal.webp",
  },
]

export const projects: Item[] = [
  {
    name: "Drift",
    description: "a personal assistant for your mail, calendar and tasks, over web chat and imessage",
    href: "https://www.usedrift.us",
    logo: "/media/logos/drift.webp",
  },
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

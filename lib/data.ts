// The only file you need to touch to update the site.
// New project? Add an object to `ships` (newest first). New role? Add to `roles`.

export const profile = {
  name: "Aryan Mittal",
  handle: "aryanm24",
  headline: "I build products and ship them",
  intro:
    "Engineer and founder. CTO of AidSnap, founder of Code4Hope. I go from idea to something people can use, then do it again.",
  location: "",
  email: "aryan.raj.mittal@gmail.com",
  links: {
    github: "https://github.com/AryanM24",
    linkedin: "https://www.linkedin.com/in/aryan-mittal11/",
  },
}

// What you're focused on right now. Keep it to 3 lines, update it every few months.
export const now = [
  "Growing AidSnap past the pre-seed",
  "Running the next Code4Hope hackathon",
  "Picking a college to build at",
]

export type Status = "live" | "building" | "archived"

export type Ship = {
  id: string // short slug, shown as a hash-style tag
  name: string
  role: string
  blurb: string
  status: Status
  proof?: string // the one number or result worth bragging about
  links: { label: string; href: string }[]
  media?: { type: "video" | "image"; src: string; poster?: string; alt: string; shape: "phone" | "wide" }
}

export const ships: Ship[] = [
  {
    id: "aidsnap",
    name: "AidSnap",
    role: "Co-founder, CTO",
    blurb: "An AI assistant that gives you first-aid guidance when it matters",
    status: "live",
    proof: "$1.5K+ pre-seed, Blue Ocean Top 100",
    links: [
      { label: "aidsnap.com", href: "https://www.aidsnap.com" },
      { label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.aidsnap.app" },
    ],
    media: { type: "video", src: "/media/aidsnap.mp4", poster: "/media/aidsnap-poster.webp", alt: "AidSnap app walkthrough", shape: "phone" },
  },
  {
    id: "koda",
    name: "KODA Finance",
    role: "Builder",
    blurb: "Personal wealth management and investment tracking in one place",
    status: "live",
    links: [
      { label: "kodafinance.com", href: "https://www.kodafinance.com" },
      { label: "Open the app", href: "https://app.kodafinance.com" },
    ],
    media: { type: "image", src: "/media/koda.webp", alt: "KODA Finance dashboard", shape: "wide" },
  },
  {
    id: "signifyr",
    name: "Signifyr",
    role: "Builder",
    blurb: "A free, open source API that transcribes sign language live",
    status: "live",
    links: [{ label: "signifyr.co", href: "https://www.signifyr.co" }],
  },
  {
    id: "code4hope",
    name: "Code4Hope",
    role: "Founder, CEO",
    blurb: "A global nonprofit running hackathons for social impact, with a 10+ person international team",
    status: "live",
    proof: "$5K+ raised for digital divide charities",
    links: [
      { label: "code4hope.net", href: "https://www.code4hope.net" },
      { label: "Blog", href: "https://blogs.code4hope.net" },
    ],
  },
  {
    id: "mittal-tutoring",
    name: "Mittal Tutoring",
    role: "Founder",
    blurb: "Project-based Python lessons for beginners, with a curriculum I wrote and teach",
    status: "live",
    proof: "$3K+ revenue, 5+ students",
    links: [{ label: "mittaltutoring.vercel.app", href: "https://mittaltutoring.vercel.app" }],
  },
]

export const roles = [
  { org: "Code4Hope", title: "Founder, CEO", period: "2024 – now" },
  { org: "AidSnap", title: "Co-founder, CTO", period: "2024 – now" },
  { org: "Mittal Tutoring", title: "Founder", period: "2024 – now" },
]

export const education = {
  school: "High School",
  period: "",
  notes: ["AP Computer Science", "FRC Robotics, Team", "cyber club", "business club", "finance club", "Math Club"],
}

export const research = [
  "Applications of AI in healthcare technology",
  "Fintech innovation and market analysis",
]

export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`

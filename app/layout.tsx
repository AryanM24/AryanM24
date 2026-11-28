import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { profile } from "@/lib/data"
import "./globals.css"

const description = `${profile.name}. ${profile.intro}`

export const metadata: Metadata = {
  title: { default: `${profile.name} · ships things`, template: `%s · ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: profile.links.github }],
  openGraph: { title: profile.name, description, type: "website" },
  twitter: { card: "summary", title: profile.name, description },
}

export const viewport: Viewport = { themeColor: "#0f0d0c", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}

import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { profile } from "@/lib/data"
import "./globals.css"

const description = `${profile.name}. Founding engineer at Drift.`

export const metadata: Metadata = {
  title: profile.name,
  description,
  authors: [{ name: profile.name, url: profile.links.github }],
  openGraph: { title: profile.name, description, type: "website" },
  twitter: { card: "summary", title: profile.name, description },
}

export const viewport: Viewport = { themeColor: "#0a0d0b", width: "device-width", initialScale: 1, viewportFit: "cover" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}

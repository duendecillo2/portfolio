import type React from "react"
import type { Metadata, Viewport } from "next"
import { IBM_Plex_Mono, Instrument_Serif, Inter_Tight } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/contexts/language-context"
import LanguageHtmlUpdater from "@/components/language-html-updater"

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

const siteUrl = "https://portfolio-martin-canguillen.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Juan Martin Canguillen — AI & Software Engineer",
    template: "%s — Juan Martin Canguillen",
  },
  description:
    "Portfolio of Juan Martin Canguillen, an AI and software engineer building production-grade backend systems, LLM-powered workflows and thoughtful interfaces.",
  applicationName: "Juan Martin Canguillen — Portfolio",
  authors: [{ name: "Juan Martin Canguillen" }],
  keywords: [
    "Juan Martin Canguillen",
    "AI Engineer",
    "Software Engineer",
    "Backend Engineer",
    "NestJS",
    "Django",
    "LLM",
    "RAG",
    "TypeScript",
    "Python",
    "Cardano",
    "Aiken",
  ],
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Juan Martin Canguillen",
    title: "Juan Martin Canguillen — AI & Software Engineer",
    description:
      "Production-grade backend systems, AI-powered workflows and interfaces built with care.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Juan Martin Canguillen — AI & Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Juan Martin Canguillen — AI & Software Engineer",
    description:
      "Production-grade backend systems, AI-powered workflows and interfaces built with care.",
    images: ["/og-image.png"],
  },
}

export const viewport: Viewport = {
  themeColor: "#f2efe7",
  colorScheme: "light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="grain bg-paper font-sans text-ink antialiased">
        <LanguageProvider>
          <LanguageHtmlUpdater>{children}</LanguageHtmlUpdater>
        </LanguageProvider>
      </body>
    </html>
  )
}

import type { Metadata } from "next"

const projectTitles: Record<string, string> = {
  rentchain: "RentChain — Cardano Rental Escrow",
  "nor-dental-pilar": "Nordental Pilar — Dental Clinic Platform",
  "mundo-figus-store": "Mundo Figus Store",
  "mundo-app": "MundoFigus Mobile App",
  "auction-website": "Real-Time Auction Platform",
  "ticket-system": "Ticket Management System",
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const title = projectTitles[id] ?? "Project case study"
  return {
    title,
    description: `Case study: ${title} by Juan Martin Canguillen.`,
  }
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children
}

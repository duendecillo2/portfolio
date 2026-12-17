export interface ProjectMeta {
  id: string
  title: string
  description: string
}

// Server-safe registry of indexable project case studies.
// Keep in sync with the project ids exposed by data/projects.ts.
export const PROJECT_META: Record<string, ProjectMeta> = {
  rentchain: {
    id: "rentchain",
    title: "RentChain — Cardano Rental Escrow",
    description:
      "A rental protocol on Cardano: security-deposit escrow, rent collection with immutable receipts and 2-of-3 dispute resolution, built at the Cardano DevX Hackathon 2026.",
  },
  "nor-dental-pilar": {
    id: "nor-dental-pilar",
    title: "Nordental Pilar — Dental Clinic Platform",
    description:
      "Editorial website for Nordental Pilar, the dental implant practice of Dr. Oscar Alberto Canguillen in Pilar, Buenos Aires: treatments, a four-step implant protocol, clinic gallery, FAQ and WhatsApp booking.",
  },
  "mundo-figus-store": {
    id: "mundo-figus-store",
    title: "Mundo Figus Store",
    description:
      "Full-stack SEO-driven e-commerce platform designed to scale online sales and organic acquisition.",
  },
  "mundo-app": {
    id: "mundo-app",
    title: "MundoFigus Mobile App",
    description:
      "Native mobile app for the Mundo Figus sticker-album business: browse the album catalog, track which stickers you own or still need, and buy or exchange the missing ones with a built-in cart and checkout.",
  },
  "auction-website": {
    id: "auction-website",
    title: "Real-Time Auction Platform",
    description:
      "Real-time bidding platform with WebSockets for live updates, user authentication, responsive design, and enhanced UX/UI experience built with Django.",
  },
  "ticket-system": {
    id: "ticket-system",
    title: "Ticket Management System",
    description:
      "Full-stack web platform with authentication, CRUD operations, and admin panel using Django and React.",
  },
}

export const PROJECT_IDS = Object.keys(PROJECT_META)

export function getProjectMeta(id: string): ProjectMeta | undefined {
  return PROJECT_META[id]
}

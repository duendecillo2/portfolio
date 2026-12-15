"use client"

import { useLanguage } from "@/contexts/language-context"
import { useEffect, useMemo, useState } from "react"

export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  date: string
  techStack: string[]
  demoUrl?: string
  codeUrl?: string
  imageSrc?: string
  images: string[]
  imageAspect?: "video" | "portrait" | "auto"
  videoId?: string // YouTube video ID
}

export function useProjects() {
  const { t, language } = useLanguage();
  const [forceUpdate, setForceUpdate] = useState(0);
  
  // Force update when language changes
  useEffect(() => {
    const handleLanguageChange = () => {
      setForceUpdate(prev => prev + 1);
    };
    
    document.addEventListener('languageChanged', handleLanguageChange);
    return () => {
      document.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  // Use useMemo to re-calculate projects when language changes
  const projects: Project[] = useMemo(() => [
    {
      id: "rentchain",
      title: t("projects.rentchain.title"),
      description: t("projects.rentchain.description"),
      longDescription: t("projects.rentchain.longDescription"),
      date: t("projects.rentchain.date"),
      techStack: ["Aiken", "Plutus V3", "Cardano", "MeshJS", "TypeScript", "React", "Vite", "CIP-30", "Blockfrost", "Yaci DevKit"],
      demoUrl: "https://alquiler-cardano.vercel.app/",
      codeUrl: "https://github.com/Gonzalo-Ranieri/alquiler-cardano",
      imageAspect: "auto",
      imageSrc: "/images/rentchain-landing.webp",
      images: [
        "/images/rentchain-landing.webp",
        "/images/rentchain-tenant.webp",
        "/images/rentchain-landlord.webp",
      ],
    },
    {
      id: "nor-dental-pilar",
      title: t("projects.dental.title"),
      description: t("projects.dental.description"),
      longDescription: t("projects.dental.longDescription"),
      date: t("projects.dental.date"),
      techStack: ["Next.js", "React", "Responsive Design", "Accessible Tabs", "Local SEO", "WhatsApp Booking", "Vercel"],
      demoUrl: "https://www.nordentalpilar.com.ar/",
      imageAspect: "auto",
      imageSrc: "/images/nordental-hero.webp",
      images: [
        "/images/nordental-hero.webp",
        "/images/nordental-criterion.webp",
        "/images/nordental-process.webp",
        "/images/nordental-specialist.webp",
        "/images/nordental-consultorio.webp",
        "/images/nordental-mobile.webp",
      ],
    },
    {
      id: "auction-website",
      title: t("projects.project1.title"),
      description: t("projects.project1.description"),
      longDescription: t("projects.project1.longDescription"),
      date: t("projects.project1.date"),
      techStack: ["Django", "Python", "WebSockets", "HTML/CSS", "JavaScript", "UX/UI", "PostgreSQL", "SMTP"],
      demoUrl: "#",
      codeUrl: "#",
      imageSrc: "/images/fotoMF1.png",
      images: [
        "/images/fotoMF1.png",
        "/images/fotoMF2.png",
        "/images/fotoMF3.png",
        "/images/fotoMF4.png",
        "/images/fotoMF5.png",
        "/images/fotoMF6.png",
        "/images/fotoMF7.png",
      ],
      videoId: "2lTC5O10n9w",
    },
    {
      id: "mundo-figus-store",
      title: t("projects.project3.title"),
      description: t("projects.project3.description"),
      longDescription: t("projects.project3.longDescription"),
      date: t("projects.project3.date"),
      techStack: ["Next.js", "NestJS", "PostgreSQL", "Docker", "Nginx", "CI/CD", "JWT", "Mercado Pago", "REST API"],
      demoUrl: "https://youtu.be/y7x6XbN12sE",
      codeUrl: "#",
      imageSrc: "/images/MFWEB1.Png",
      images: [
        "/images/MFWEB1.Png",
        "/images/MFWEB2.Png",
        "/images/MFWEB3.Png",
        "/images/MFWEB4.Png",
      ],
      videoId: "y7x6XbN12sE",
    },
    {
      id: "mundo-app",
      title: t("projects.project4.title"),
      description: t("projects.project4.description"),
      longDescription: t("projects.project4.longDescription"),
      date: t("projects.project4.date"),
      techStack: ["Flutter", "Dart", "Riverpod", "FastAPI", "Python", "SQLAlchemy", "PostgreSQL", "Redis", "Firebase", "Docker", "Nginx", "Mercado Pago"],
      demoUrl: "#",
      codeUrl: "#",
      imageSrc: "/images/MFAPP1.jpg",
      imageAspect: "portrait",
      images: [
        "/images/MFAPP1.jpg",
        "/images/MFAPP3.jpg",
        "/images/MFAPP2.jpg",
        "/images/MFAPP4.jpg",
        "/images/MFAPP5.jpg",
      ],
    },
    {
      id: "ticket-system",
      title: t("projects.project2.title"),
      description: t("projects.project2.description"),
      longDescription: t("projects.project2.longDescription"),
      date: t("projects.project2.date"),
      techStack: ["Django", "React", "Bootstrap", "JavaScript", "REST API", "PostgreSQL", "UX/UI", "HTML/CSS", "SQLite"],
      demoUrl: "#",
      codeUrl: "#",
      imageSrc: "/images/fotoST1.png",
      images: [
        "/images/fotoST1.png",
        "/images/fotoST2.png",
        "/images/fotoST3.png",
        "/images/fotoST4.png",
        "/images/fotoST5.png",
        "/images/fotoST6.png",
        "/images/fotoST7.png",
        "/images/fotoST8.png",
        "/images/fotoST9.png",
        "/images/fotoST10.png",
        "/images/fotoST11.png",
        "/images/fotoST12.png",
      ],
      videoId: "kF1iR2oSZmc",
    },
  ], [t, language, forceUpdate]); // Add dependencies including forceUpdate

  return projects;
}

"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/language-context"
import LanguageSwitcher from "@/components/ui/language-switcher"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [active, setActive] = useState("")
  const { t } = useLanguage()
  const reduceMotion = useReducedMotion()

  const navItems = [
    { id: "about", label: t("nav.about"), index: "01" },
    { id: "skills", label: t("nav.skills"), index: "02" },
    { id: "projects", label: t("nav.projects"), index: "03" },
    { id: "experience", label: t("nav.experience"), index: "04" },
    { id: "education", label: t("nav.education"), index: "05" },
    { id: "certifications", label: t("nav.certifications"), index: "06" },
    { id: "international", label: t("nav.global"), index: "07" },
    { id: "contact", label: t("nav.contact"), index: "08" },
  ]

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [isOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="shell">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link href="/" className="group inline-flex items-baseline gap-2 text-ink" aria-label="Juan Martin Canguillen — home">
            <span className="font-mono text-[11px] font-medium tracking-[0.2em]">JMC</span>
            <span className="hidden font-serif text-lg italic leading-none sm:inline">Juan Martin Canguillen</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-200 group-hover:scale-150" aria-hidden="true" />
          </Link>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className={cn(
                  "relative py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200",
                  active === item.id ? "text-ink" : "text-stone hover:text-ink",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300",
                    active === item.id ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link
              href="/#contact"
              className="hidden h-9 items-center border border-ink bg-ink px-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper transition-colors hover:border-accent-hover hover:bg-accent-hover md:inline-flex"
            >
              {t("nav.contact")}
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen((value) => !value)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-accent-ink xl:hidden"
            >
              {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-4rem)] overflow-y-auto bg-paper xl:hidden"
          >
            <nav className="shell flex min-h-full flex-col justify-between py-8" aria-label="Mobile">
              <ul className="border-t border-line">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
                    className="border-b border-line"
                  >
                    <Link
                      href={`/#${item.id}`}
                      onClick={() => setIsOpen(false)}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <span className="font-serif text-3xl leading-none text-ink sm:text-4xl">{item.label}</span>
                      <span className="font-mono text-[10px] tracking-[0.16em] text-stone">{item.index}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                <span>La Plata, AR · UTC−3</span>
                <a href="mailto:jmcanguillen@gmail.com" className="link-line text-ink">
                  jmcanguillen@gmail.com
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Navbar

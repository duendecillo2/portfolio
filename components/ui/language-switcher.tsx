"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import { useLanguage, type Language } from "@/contexts/language-context"
import { cn } from "@/lib/utils"

const languages: { value: Language; code: string; label: string }[] = [
  { value: "en", code: "EN", label: "English" },
  { value: "es", code: "ES", label: "Español" },
  { value: "pt", code: "PT", label: "Português" },
  { value: "ru", code: "RU", label: "Русский" },
  { value: "zh", code: "ZH", label: "中文" },
]

export default function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  const current = languages.find((item) => item.value === language) ?? languages[0]

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-label="Change language"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-9 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-accent-ink"
      >
        <span>{current.code}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open ? (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute right-0 top-full z-50 mt-2 min-w-[10.5rem] border border-line-strong bg-paper py-1 shadow-[6px_6px_0_rgba(20,19,15,0.08)]"
        >
          {languages.map((item) => (
            <li key={item.value} role="option" aria-selected={item.value === language}>
              <button
                type="button"
                onClick={() => {
                  setLanguage(item.value)
                  setOpen(false)
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-6 px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                  item.value === language
                    ? "bg-ink text-paper"
                    : "text-ink-soft hover:bg-paper-deep hover:text-ink",
                )}
              >
                <span>{item.label}</span>
                <span className="opacity-60">{item.code}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

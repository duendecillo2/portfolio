"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}

export function Reveal({ children, className, delay = 0, y = 24, once = true }: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px -8% 0px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

interface SectionHeadingProps {
  index: string
  label: string
  title: ReactNode
  subtitle?: string
  aside?: ReactNode
}

export function SectionHeading({ index, label, title, subtitle, aside }: SectionHeadingProps) {
  return (
    <Reveal className="border-t border-line pt-4 md:pt-5">
      <div className="grid grid-cols-12 gap-x-4 gap-y-5">
        <div className="col-span-12 flex items-center justify-between gap-4 md:col-span-3 md:flex-col md:items-start md:justify-start">
          <p className="eyebrow flex items-center gap-2 text-stone">
            <span className="text-accent-ink">{index}</span>
            <span aria-hidden="true">/</span>
            <span>{label}</span>
          </p>
          {aside ? <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-stone">{aside}</div> : null}
        </div>
        <div className="col-span-12 md:col-span-9">
          <h2 className="display-title max-w-4xl text-[clamp(2.5rem,5.4vw,5rem)] text-ink">{title}</h2>
          {subtitle ? (
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-soft md:text-[17px]">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </Reveal>
  )
}

"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageCarouselProps {
  images: string[]
  alt: string
  aspect?: "video" | "portrait" | "auto"
}

export default function ImageCarousel({ images, alt, aspect = "auto" }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  if (images.length === 0) {
    return (
      <div className="flex aspect-video items-center justify-center border border-line bg-paper-deep">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">No images available</p>
      </div>
    )
  }

  const nextImage = () => {
    if (images.length <= 1) return
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    if (images.length <= 1) return
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <figure>
      <div
        className={cn(
          "relative overflow-hidden border border-line-strong bg-paper-deep",
          aspect === "portrait" && "mx-auto aspect-[9/16] w-full max-w-[320px]",
          aspect === "video" && "aspect-video",
          aspect === "auto" && "aspect-[4/3]",
        )}
      >
        <Image
          src={images[currentIndex]}
          alt={`${alt} — image ${currentIndex + 1}`}
          fill
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-contain"
        />
        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-line-strong bg-paper/90 text-ink transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              <ChevronLeft size={17} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-line-strong bg-paper/90 text-ink transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              <ChevronRight size={17} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>
      <figcaption className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
        <span>
          Plate {String(currentIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
        {images.length > 1 ? (
          <span className="flex items-center gap-1">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to image ${index + 1}`}
                aria-current={index === currentIndex}
                className="flex h-9 w-7 items-center"
              >
                <span
                  className={cn(
                    "block h-px w-full transition-colors",
                    index === currentIndex ? "bg-accent" : "bg-line hover:bg-ink",
                  )}
                />
              </button>
            ))}
          </span>
        ) : null}
      </figcaption>
    </figure>
  )
}

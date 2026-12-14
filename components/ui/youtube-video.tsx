"use client"

interface YouTubeVideoProps {
  videoId: string
  title?: string
}

export default function YouTubeVideo({ videoId, title }: YouTubeVideoProps) {
  return (
    <div className="overflow-hidden border border-line-strong bg-paper-deep">
      <div className="relative aspect-video">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?rel=0`}
          title={title || "Project demo video"}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </div>
  )
}

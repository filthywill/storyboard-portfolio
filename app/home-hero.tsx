"use client"

import type { ReactNode } from "react"
import Image from "next/image"
import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MediaModal, useProjectModal } from "@/components/portfolio/media-modal"
import { BLUR_DATA_URL } from "@/components/portfolio/blur"
import { reel } from "@/lib/projects"

function formatDuration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}

/**
 * Home hero: intro copy (children, rendered on the server) + CTAs + a still of the reel.
 * The reel only loads the Vimeo player when someone asks for it (no autoplaying iframe here).
 */
export function HomeHero({ children }: { children: ReactNode }) {
  const modal = useProjectModal()
  const duration = reel.durationSeconds ? formatDuration(reel.durationSeconds) : null

  return (
    <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center">
      <div className="space-y-6">
        {children}
        <div className="flex flex-col min-[400px]:flex-row gap-3">
          <Button asChild size="lg">
            <a href="#contact">Start a project</a>
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            aria-haspopup="dialog"
            onClick={(e) => modal.open(reel, e.currentTarget)}
            className="gap-2"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Watch the reel
          </Button>
        </div>
      </div>

      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Play reel: ${reel.title}${duration ? ` (${duration})` : ""}`}
        onClick={(e) => modal.open(reel, e.currentTarget)}
        className="group relative block w-full aspect-video overflow-hidden rounded-2xl bg-muted shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Image
          src={reel.thumbnail}
          alt=""
          width={1280}
          height={720}
          priority
          sizes="(max-width: 768px) 100vw, 480px"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
        />
        <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-neutral-900 shadow-lg transition-transform group-hover:scale-[1.03]">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-white">
            <Play className="h-3.5 w-3.5 translate-x-px fill-current" aria-hidden="true" />
          </span>
          Play reel{duration ? ` · ${duration}` : ""}
        </span>
      </button>

      <MediaModal project={modal.project} onClose={modal.close} />
    </div>
  )
}

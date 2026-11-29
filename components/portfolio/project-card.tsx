"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { projectImageAlt, type CardStyle, type Project } from "@/lib/project-types"
import { BLUR_DATA_URL } from "./blur"

type StyleDef = {
  card?: string
  media?: string
  header: string
  title: string
  /** Client · role caption under the title. */
  meta: string
  /** undefined = no description line rendered */
  description?: string
  showCategory?: boolean
  image: string
  /** Cards with index below this load eagerly with priority. */
  priorityCount: number
}

const IMAGE_COVER = "w-full h-full object-cover"
const META_SM = "text-sm font-medium text-foreground/80"
const META_XS = "text-xs font-medium text-foreground/80"

/** Typography/spacing presets, matching each section's pre-refactor markup. */
const CARD_STYLES: Record<CardStyle, StyleDef> = {
  // Animation featured row: category badge, text fills the card height.
  featured: {
    card: "h-full flex flex-col",
    media: "flex-shrink-0",
    header: "p-4 md:p-5 flex-1 flex flex-col min-h-0",
    title: "text-xl",
    meta: META_SM,
    description: "flex-1",
    showCategory: true,
    image: IMAGE_COVER,
    priorityCount: 3,
  },
  standard: { header: "p-4 md:p-5", title: "text-xl", meta: META_SM, description: "", image: IMAGE_COVER, priorityCount: 3 },
  compact: { header: "p-3 md:p-4", title: "text-lg", meta: META_XS, description: "text-xs", image: IMAGE_COVER, priorityCount: 3 },
  editing: {
    header: "p-3 md:p-4",
    title: "text-lg",
    meta: META_XS,
    description: "text-xs leading-snug",
    image: IMAGE_COVER,
    priorityCount: 3,
  },
  // Corporate/Advertising had a hidden category badge above the title that still pushed it down 0.375rem.
  "editing-spaced": {
    header: "p-3 md:p-4",
    title: "text-lg mt-1.5",
    meta: META_XS,
    description: "text-xs leading-snug",
    image: IMAGE_COVER,
    priorityCount: 3,
  },
  storyboard: {
    header: "px-3 pt-2 pb-2 md:px-3 md:pt-2.5 md:pb-2.5",
    title: "text-base",
    meta: META_XS,
    // Storyboards show hoverText (the project blurb) here instead of `description`.
    description: "text-xs leading-snug",
    image: "w-full h-full object-cover object-center scale-150 group-hover:scale-[1.65] transition-transform duration-300",
    priorityCount: 2,
  },
  social: { header: "p-3 md:p-4", title: "text-lg", meta: META_XS, image: IMAGE_COVER, priorityCount: 0 },
}

/** "Client · Role, Role". Agency is named when there's no client; blank parts are skipped. */
export function projectCaption(project: Project): string {
  const who = project.client ?? (project.agency ? `${project.agency} (agency)` : undefined)
  return [who, project.roles.join(", ")].filter(Boolean).join(" · ")
}

/** Hover previews only on devices with a real hover pointer: phones never fetch them (a tap fires mouseenter). */
const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches

export type OpenProject = (project: Project, trigger: HTMLElement) => void

export function ProjectCard({
  project,
  index,
  cardStyle,
  sizes,
  priority: sectionPriority = false,
  className,
  onOpen,
}: {
  project: Project
  index: number
  cardStyle: CardStyle
  /** `sizes` for the card image; see cardImageSizes() in grid-variants.ts. */
  sizes: string
  /** Set on the page's first section only, so below-the-fold cards don't compete with the hero. */
  priority?: boolean
  className?: string
  onOpen: OpenProject
}) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const s = CARD_STYLES[cardStyle]
  const priority = sectionPriority && index < s.priorityCount
  const showPreview = !!project.previewVideo && (hovered || focused)

  const caption = projectCaption(project)

  return (
    <Card
      className={cn(
        "group overflow-hidden hover:shadow-lg transition-all duration-300",
        // Keyboard focus ring around the whole card (the button inside is what takes focus).
        "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background",
        s.card,
        className,
      )}
    >
      <button
        type="button"
        aria-label={`Open ${project.title}`}
        aria-haspopup="dialog"
        className={cn(
          "block w-full aspect-[2/1] md:aspect-[4/3] overflow-hidden cursor-pointer relative focus-visible:outline-none",
          s.media,
        )}
        onClick={(e) => onOpen(project, e.currentTarget)}
        onMouseEnter={() => project.previewVideo && canHover() && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={(e) => project.previewVideo && canHover() && e.currentTarget.matches(":focus-visible") && setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        {/* Mounted, and so downloaded, only while the card is hovered or keyboard-focused. */}
        {showPreview && (
          <video
            src={project.previewVideo}
            className="absolute inset-0 w-full h-full object-cover z-10"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
        )}

        <Image
          src={project.thumbnail}
          alt={projectImageAlt(project)}
          width={400}
          height={300}
          className={s.image}
          style={project.thumbnailPosition ? { objectPosition: project.thumbnailPosition } : undefined}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          quality={85}
          sizes={sizes}
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
        />
      </button>
      <CardHeader className={s.header}>
        {s.showCategory && (
          <div className="flex items-center justify-between">
            <Badge variant="secondary">{project.category}</Badge>
          </div>
        )}
        <CardTitle as="h3" className={cn("group-hover:text-primary transition-colors", s.title)}>{project.title}</CardTitle>
        {caption && <p className={s.meta}>{caption}</p>}
        {s.description !== undefined && (
          <CardDescription className={s.description || undefined}>{project.hoverText || project.description}</CardDescription>
        )}
      </CardHeader>
    </Card>
  )
}

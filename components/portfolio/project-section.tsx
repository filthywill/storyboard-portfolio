"use client"

import { SectionHeaderBadge } from "@/components/section-header-badge"
import { cn } from "@/lib/utils"
import type { ResolvedSection } from "@/lib/project-types"
import { cardImageSizes, gridClasses } from "./grid-variants"
import { ProjectCard, type OpenProject } from "./project-card"

export function ProjectSection({
  section,
  onOpen,
  className = "pt-0 pb-2",
  panelClassName = "p-3 md:p-3",
  contained = true,
  priority = false,
}: {
  /** Resolved on the server (resolveSection in lib/projects.ts) so the full data file stays out of the client bundle. */
  section: ResolvedSection
  onOpen: OpenProject
  /** Vertical spacing on the <section>. */
  className?: string
  /** Padding on the rounded muted panel. */
  panelClassName?: string
  /** Wrap in the page container. False when a parent already provides it (Editing's Corporate/Advertising pair). */
  contained?: boolean
  /** First section on the page: its first few cards load eagerly with high priority. Later sections lazy-load. */
  priority?: boolean
}) {
  const items = section.projects
  if (items.length === 0) return null

  const g = gridClasses(section.grid, items.length, section.orphanMaxWidth)
  const hasOrphan = items.length % 2 === 1
  const sizes = (orphan: boolean) =>
    cardImageSizes(section.grid, items.length, {
      orphan,
      orphanMaxWidth: section.orphanMaxWidth,
      split: !contained,
      // Storyboard cards zoom the image 1.5x (and crop wide panels on desktop); ask for a wider source so they stay sharp.
      ...(section.card === "storyboard" && { zoom: 1.5, desktopCrop: 1.35 }),
    })

  const grid = (
    <div className={g.grid}>
      {items.map((project, index) => {
        const isOrphan = hasOrphan && index === items.length - 1
        const card = (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            cardStyle={section.card}
            sizes={sizes(isOrphan)}
            priority={priority}
            className={isOrphan ? g.orphanCard : undefined}
            onOpen={onOpen}
          />
        )
        if (!g.wrapper) return card
        return (
          <div key={project.slug} className={isOrphan ? g.orphanWrapper : g.wrapper}>
            {card}
          </div>
        )
      })}
    </div>
  )

  const panel = (
    <div className={cn("bg-muted/80 rounded-3xl border border-muted/30", panelClassName)}>
      {section.title && (
        <h2 className="text-center space-y-2 mb-4 mt-0">
          <SectionHeaderBadge>{section.title}</SectionHeaderBadge>
        </h2>
      )}
      {grid}
    </div>
  )

  return (
    <section id={section.id} className={className}>
      {contained ? <div className="container max-w-[1025px] mx-auto px-4">{panel}</div> : panel}
    </section>
  )
}

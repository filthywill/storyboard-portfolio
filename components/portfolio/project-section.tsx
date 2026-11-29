"use client"

import { SectionHeaderBadge } from "@/components/section-header-badge"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { getProjects, type SectionDef } from "@/lib/projects"
import { gridClasses } from "./grid-variants"
import { ProjectCard, type OpenProject } from "./project-card"

export function ProjectSection({
  section,
  onOpen,
  className = "pt-0 pb-2",
  panelClassName = "p-3 md:p-3",
  contained = true,
}: {
  section: SectionDef
  onOpen: OpenProject
  /** Vertical spacing on the <section>. */
  className?: string
  /** Padding on the rounded muted panel. */
  panelClassName?: string
  /** Wrap in the page container. False when a parent already provides it (Editing's Corporate/Advertising pair). */
  contained?: boolean
}) {
  const items = getProjects(section.slugs)
  if (items.length === 0) return null

  const g = gridClasses(section.grid, items.length, section.orphanMaxWidth)
  const hasOrphan = items.length % 2 === 1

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

  const hasTooltips = items.some((p) => p.hoverText)

  const panel = (
    <div className={cn("bg-muted/80 rounded-3xl border border-muted/30", panelClassName)}>
      {section.title && (
        <h2 className="text-center space-y-2 mb-4 mt-0">
          <SectionHeaderBadge>{section.title}</SectionHeaderBadge>
        </h2>
      )}
      {hasTooltips ? <TooltipProvider delayDuration={300}>{grid}</TooltipProvider> : grid}
    </div>
  )

  return (
    <section id={section.id} className={className}>
      {contained ? <div className="container max-w-[1025px] mx-auto px-4">{panel}</div> : panel}
    </section>
  )
}

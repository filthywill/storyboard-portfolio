"use client"

import type { ResolvedSection } from "@/lib/project-types"
import { MediaModal, useProjectModal } from "@/components/portfolio/media-modal"
import { ProjectSection } from "@/components/portfolio/project-section"

export type AnimationProjectsSections = Record<"featured" | "motionGraphics" | "shorts" | "visualEffects" | "logo", ResolvedSection>

/** Sections arrive resolved from the server page, so lib/projects.ts stays out of the client bundle. */
export function AnimationProjects({ sections: s }: { sections: AnimationProjectsSections }) {
  const modal = useProjectModal()

  return (
    <>
      <ProjectSection section={s.featured} priority onOpen={modal.open} className="pt-4 pb-2" panelClassName="p-4 md:p-6" />
      <ProjectSection section={s.motionGraphics} onOpen={modal.open} />
      <ProjectSection section={s.shorts} onOpen={modal.open} />
      <ProjectSection section={s.visualEffects} onOpen={modal.open} />
      <ProjectSection section={s.logo} onOpen={modal.open} />
      <MediaModal project={modal.project} onClose={modal.close} />
    </>
  )
}

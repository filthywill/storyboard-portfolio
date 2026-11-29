"use client"

import type { ResolvedSection } from "@/lib/project-types"
import { MediaModal, useProjectModal } from "@/components/portfolio/media-modal"
import { ProjectSection } from "@/components/portfolio/project-section"

export type StoryboardProjectsSections = Record<"film" | "animation" | "motionGraphics", ResolvedSection>

/** Sections arrive resolved from the server page, so lib/projects.ts stays out of the client bundle. */
export function StoryboardProjects({ sections: s }: { sections: StoryboardProjectsSections }) {
  const modal = useProjectModal()

  return (
    <>
      <ProjectSection section={s.film} priority onOpen={modal.open} className="pt-4 pb-2" />
      <ProjectSection section={s.animation} onOpen={modal.open} />
      <ProjectSection section={s.motionGraphics} onOpen={modal.open} className="pt-0 pb-2" />
      <MediaModal project={modal.project} onClose={modal.close} />
    </>
  )
}

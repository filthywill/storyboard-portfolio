"use client"

import { sections } from "@/lib/projects"
import { MediaModal, useProjectModal } from "@/components/portfolio/media-modal"
import { ProjectSection } from "@/components/portfolio/project-section"

export function AnimationProjects() {
  const modal = useProjectModal()
  const s = sections.animation

  return (
    <>
      <ProjectSection section={s.featured} onOpen={modal.open} className="pt-4 pb-2" panelClassName="p-4 md:p-6" />
      <ProjectSection section={s.motionGraphics} onOpen={modal.open} />
      <ProjectSection section={s.shorts} onOpen={modal.open} />
      <ProjectSection section={s.visualEffects} onOpen={modal.open} />
      <ProjectSection section={s.logo} onOpen={modal.open} />
      <MediaModal project={modal.project} onClose={modal.close} />
    </>
  )
}

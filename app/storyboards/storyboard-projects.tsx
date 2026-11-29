"use client"

import { sections } from "@/lib/projects"
import { MediaModal, useProjectModal } from "@/components/portfolio/media-modal"
import { ProjectSection } from "@/components/portfolio/project-section"

export function StoryboardProjects() {
  const modal = useProjectModal()
  const s = sections.storyboards

  return (
    <>
      <ProjectSection section={s.film} onOpen={modal.open} className="pt-4 pb-2" />
      <ProjectSection section={s.animation} onOpen={modal.open} />
      <ProjectSection section={s.motionGraphics} onOpen={modal.open} className="pt-0 pb-12" />
      <MediaModal project={modal.project} onClose={modal.close} />
    </>
  )
}

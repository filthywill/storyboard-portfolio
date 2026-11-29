"use client"

import type { ResolvedSection } from "@/lib/project-types"
import { MediaModal, useProjectModal } from "@/components/portfolio/media-modal"
import { ProjectSection } from "@/components/portfolio/project-section"

export type EditingProjectsSections = Record<"political" | "documentary" | "corporate" | "advertising" | "social", ResolvedSection>

/** Sections arrive resolved from the server page, so lib/projects.ts stays out of the client bundle. */
export function EditingProjects({ sections: s }: { sections: EditingProjectsSections }) {
  const modal = useProjectModal()

  return (
    <>
      <ProjectSection section={s.political} priority onOpen={modal.open} />
      <ProjectSection section={s.documentary} onOpen={modal.open} />

      {/* Corporate & Advertising: side-by-side at lg (1024px), each max 2 columns */}
      <div className="container max-w-[1025px] mx-auto px-4 lg:grid lg:grid-cols-2 lg:gap-6">
        <ProjectSection section={s.corporate} onOpen={modal.open} contained={false} />
        <ProjectSection section={s.advertising} onOpen={modal.open} contained={false} />
      </div>

      <ProjectSection section={s.social} onOpen={modal.open} className="pt-1 pb-2" />
      <MediaModal project={modal.project} onClose={modal.close} />
    </>
  )
}

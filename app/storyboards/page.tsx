import { Badge } from "@/components/ui/badge"
import StoryboardSlideshow from "@/components/storyboard-slideshow"
import { SiteHeader } from "@/components/site-header"
import { ClosingCta } from "@/components/closing-cta"
import { StoryboardProjects } from "./storyboard-projects"
import { resolveSections, sections } from "@/lib/projects"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata("/storyboards")

export default function StoryboardsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative py-12 md:py-12 pb-4 md:pb-4 overflow-hidden">
        <div className="container max-w-[1025px] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-stretch">
            <div className="space-y-8 flex flex-col justify-center">
              <div className="space-y-3">
                <Badge variant="outline" className="w-fit px-4 py-1 text-md">
                  Storyboards
                </Badge>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
                  Storyboard Artist for Commercials, Film &amp; Animation
                </h1>
                <p className="text-xl">
                  Visual <span className="font-semibold">storytelling</span>: helping studios and brands communicate
                  their vision through drawings.
                </p>
                <p className="text-md text-muted-foreground">
                With a background in the film and animation industry, I bring a strong understanding of production workflows and film language to every storyboard. My experience spans both entertainment and commercial advertising, allowing me to adapt quickly to different creative and production needs.</p>
              </div>
            </div>

            <StoryboardSlideshow />
          </div>
        </div>
      </section>

      <StoryboardProjects sections={resolveSections(sections.storyboards)} />
      <ClosingCta />
    </div>
  )
}

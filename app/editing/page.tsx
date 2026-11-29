import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import { ClosingCta } from "@/components/closing-cta"
import { EditingProjects } from "./editing-projects"
import { resolveSections, sections } from "@/lib/projects"
import type { Metadata } from "next"
import { pageMetadata, videoListJsonLd } from "@/lib/seo"
import { JsonLd } from "@/components/json-ld"

export const metadata: Metadata = pageMetadata("/editing")

export default function EditingPage() {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={videoListJsonLd("editing")} />
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative py-8 md:py-8 pb-4 md:pb-4 overflow-hidden">
        <div className="container max-w-[1025px] mx-auto px-4">
          <div className="flex flex-col items-center justify-center text-center space-y-3">
            <Badge variant="outline" className="w-fit px-4 py-1 text-md">
              Video Editing
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight max-w-3xl text-balance">
              Video Editor: Documentary, Commercial &amp; Political
            </h1>
            <p className="text-xl">
              Telling stories through <span className="font-semibold">film</span>.
            </p>
            <p className="text-md md:text-md text-muted-foreground max-w-2xl" style={{ lineHeight: '1.3' }}>
            My editing approach focuses on clarity and intent, designed to tell stories that land their message effectively. I've cut a wide range of work — from documentaries and promotional content to performance-driven ads and political spots for the 2026 midterms — shaping raw footage with an emphasis on pacing, structure, and flow.
            </p>
          </div>
        </div>
      </section>

      <EditingProjects sections={resolveSections(sections.editing)} />
      <ClosingCta />
    </div>
  )
}

import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import { EditingProjects } from "./editing-projects"

export default function EditingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative py-8 md:py-8 pb-4 md:pb-4 overflow-hidden">
        <div className="container max-w-[1025px] mx-auto px-4">
          <div className="flex flex-col items-center justify-center text-center space-y-3">
            <Badge variant="outline" className="w-fit px-4 py-1 text-md">
              Video Editor
            </Badge>
            <h1 className="text-4xl md:text-4xl font-bold tracking-tight max-w-3xl">
              Telling Stories Through <span className="text-primary">Film</span>
            </h1>
            <p className="text-md md:text-md text-muted-foreground max-w-2xl" style={{ lineHeight: '1.3' }}>
            My editing approach focuses on clarity and intent, designed to tell stories that land their message effectively. I've cut a wide range of work — from documentaries to promotional content and performance-driven ads — shaping raw footage with an emphasis on pacing, structure, and flow.
            </p>
          </div>
        </div>
      </section>

      <EditingProjects />
    </div>
  )
}

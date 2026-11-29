import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import { ClosingCta } from "@/components/closing-cta"
import { AnimationProjects } from "./animation-projects"
import { formatDuration, reel, resolveSections, sections } from "@/lib/projects"
import { ReelEmbed } from "@/components/reel-embed"
import type { Metadata } from "next"
import { pageMetadata, videoListJsonLd } from "@/lib/seo"
import { JsonLd } from "@/components/json-ld"

export const metadata: Metadata = pageMetadata("/animation")

export default function AnimationPage() {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={videoListJsonLd("animation")} />
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative py-12 md:py-12 pb-4 md:pb-4 overflow-hidden">
        <div className="container max-w-[1025px] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-stretch">
            <div className="space-y-8 flex flex-col justify-center">
              <div className="space-y-3">
                <Badge variant="outline" className="w-fit px-4 py-1 text-md">
                  Motion &amp; Animation
                </Badge>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
                  Motion Graphics Designer &amp; Animator
                </h1>
                <p className="text-xl">
                  Bringing ideas to <span className="font-semibold">life</span>: telling stories through art and design.
                </p>
                <p className="text-md text-muted-foreground">
                I work across both 2D and 3D animation, with experience ranging from character animation and motion graphics to visual effects for film. Over the years, I’ve collaborated with talented studios and globally recognized brands to create everything from music videos to advertising campaigns.
                </p>
              </div>
            </div>

            <div className="relative">
              <ReelEmbed
                priority
                videoId={reel.video?.provider === "vimeo" ? reel.video.id : ""}
                poster={reel.thumbnail}
                title="Will Samatis animation reel"
                duration={reel.durationSeconds ? formatDuration(reel.durationSeconds) : undefined}
              >
                {/* Animation Reel Label */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge variant="outline" className="px-4 py-1 text-sm font-medium bg-background/95 backdrop-blur-sm border-border/50 rounded-md">
                    Animation Reel
                  </Badge>
                </div>
              </ReelEmbed>
            </div>
          </div>
        </div>
      </section>

      <AnimationProjects sections={resolveSections(sections.animation)} />
      <ClosingCta />
    </div>
  )
}

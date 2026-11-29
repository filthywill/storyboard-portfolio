import { Badge } from "@/components/ui/badge"
import Link from "next/link"

import { SiteHeader } from "@/components/site-header"
import { ContactSection } from "@/components/contact/contact-section"
import { site } from "@/lib/site"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata("/about")

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative py-6 md:py-6 pb-4 md:pb-4 overflow-hidden">
        <div className="container max-w-[1025px] mx-auto px-4">
          <div className="text-center space-y-3">
            <Badge variant="outline">{site.tagline}</Badge>
            <h1 className="text-4xl md:text-4xl font-bold tracking-tight">
              About Will Samatis
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              <Link href="/storyboards" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
                Storyboard Design
              </Link>
              {" 〡 "}
              <Link href="/animation#motion-graphics" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
                Motion Graphics
              </Link>
              {" 〡 "}
              <Link href="/animation#2d-animation" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
                Animation Production
              </Link>
              {" 〡 "}
              <Link href="/editing" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
                Video Editing
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-6 bg-muted/80">
        <div className="container max-w-[1025px] mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="space-y-6">
              <div className="space-y-3 text-md text-muted-foreground">
                <p>
                  I&apos;m a storyboard artist, animator and video editor based in Boston, with 15+ years in film,
                  animation and commercial production. I&apos;ve drawn boards for Red Bull, Reebok and Subway, created
                  motion graphics and visual effects for Under Armour, Microsoft, KIND and SolidWorks, and edited
                  corporate and documentary films for Converse and Midrex.
                </p>
                <p>
                  Because I cover the whole pipeline, from storyboards and animatics through animation to the final
                  edit, your project can stay with one person from first sketch to delivery. I work directly with
                  agencies, in-house brand teams, production companies and campaigns: on-site in New England, remote
                  anywhere.
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h2 className="font-medium">Technical Skills</h2>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Illustration & Concept Art</li>
                      <li>• 2D & 3D Animation</li>
                      <li>• Video Editing</li>
                      <li>• Cinematic composition</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-medium">Industry Knowledge</h2>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Film & Animation production</li>
                      <li>• Online marketing</li>
                      <li>• Commercial advertising</li>
                      <li>• Software & Games</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden bg-muted">
                <iframe
                  src="https://player.vimeo.com/video/996804148?autoplay=1&loop=1&autopause=0&muted=1&title=0&byline=0&portrait=0"
                  className="w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  title="Will Samatis animation reel"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />

    </div>
  )
} 
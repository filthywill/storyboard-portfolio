import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import { SectionHeaderBadge } from "@/components/section-header-badge"
import { ContactSection } from "@/components/contact/contact-section"
import { BLUR_DATA_URL } from "@/components/portfolio/blur"
import { getProject, reel } from "@/lib/projects"
import { howIWork, selectedClients, site } from "@/lib/site"
import { HomeHero } from "./home-hero"
import type { Metadata } from "next"
import { homeJsonLd, pageMetadata } from "@/lib/seo"
import { JsonLd } from "@/components/json-ld"

export const metadata: Metadata = pageMetadata("/")

const disciplines = [
  {
    title: "Storyboards",
    href: "/storyboards",
    cta: "See storyboards",
    blurb: "Shooting boards, animatics and concept frames for commercials, film and animation.",
    project: getProject("red-bull-creation"),
  },
  {
    title: "Motion & Animation",
    href: "/animation",
    cta: "See animation",
    blurb: "2D/3D animation, motion graphics, logo animation and VFX.",
    project: getProject("womens-fit-collection"),
  },
  {
    title: "Video Editing",
    href: "/editing",
    cta: "See editing",
    blurb: "Documentary, corporate, advertising, social and political spots, cut for pace and message.",
    project: getProject("converse-newline"),
  },
]

const PANEL = "bg-muted/80 rounded-3xl border border-muted/30"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={homeJsonLd()} />
      <SiteHeader />

      {/* Hero */}
      <section className="py-8 md:py-14">
        <div className="container max-w-[1025px] mx-auto px-4">
          <HomeHero reel={reel}>
            <div className="space-y-4">
              <Badge variant="outline" className="w-fit px-3 py-1 text-xs sm:text-sm font-medium">
                {site.tagline}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
                Storyboards, animation and edits, from one artist.
              </h1>
              <p className="text-base md:text-lg text-muted-foreground">
                I&apos;m Will Samatis, a Boston-based storyboard artist, motion designer and video editor. I&apos;ve
                drawn boards for Red Bull, Reebok, Subway and other global brands, as well as independent films and
                TV series. I&apos;ve also animated and cut a wide range of work for agencies, companies and campaigns
                across the country.
              </p>
            </div>
          </HomeHero>
        </div>
      </section>

      {/* Selected clients */}
      <section aria-labelledby="clients-heading" className="pb-8 md:pb-10">
        <div className="container max-w-[1025px] mx-auto px-4">
          <div className="border-y py-5 text-center space-y-2">
            <h2 id="clients-heading" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Selected clients
            </h2>
            <ul className="flex flex-wrap justify-center gap-x-5 md:gap-x-7 gap-y-1 text-base md:text-lg font-semibold text-foreground/80">
              {selectedClients.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Disciplines */}
      <section aria-labelledby="work-heading" className="pb-4">
        <div className="container max-w-[1025px] mx-auto px-4">
          <div className={`${PANEL} p-4 md:p-6`}>
            <h2 id="work-heading" className="text-center mb-4">
              <SectionHeaderBadge>What I do</SectionHeaderBadge>
            </h2>
            <ul className="grid gap-4 grid-cols-1 min-[685px]:grid-cols-3">
              {disciplines.map((d) => (
                <li key={d.href}>
                  <Link
                    href={d.href}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <div className="aspect-[2/1] min-[685px]:aspect-[4/3] overflow-hidden">
                      <Image
                        src={d.project.thumbnail}
                        alt=""
                        width={400}
                        height={300}
                        sizes="(max-width: 685px) 100vw, 320px"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-4 md:p-5">
                      <h3 className="text-xl font-semibold tracking-tight group-hover:text-primary transition-colors">
                        {d.title}
                      </h3>
                      <p className="text-sm text-muted-foreground flex-1">{d.blurb}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-medium">
                        {d.cta}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How I work */}
      <section aria-labelledby="how-heading" className="py-4">
        <div className="container max-w-[1025px] mx-auto px-4">
          <div className={`${PANEL} p-4 md:p-6`}>
            <h2 id="how-heading" className="text-center mb-4">
              <SectionHeaderBadge>How I work</SectionHeaderBadge>
            </h2>
            <ul className="grid gap-3 min-[685px]:grid-cols-3">
              {howIWork.map((line) => (
                <li key={line} className="rounded-lg border bg-card px-4 py-3 text-sm md:text-base">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactSection className="pb-12" />
    </div>
  )
}

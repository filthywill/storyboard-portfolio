import { Mail, MapPin } from "lucide-react"
import { SectionHeaderBadge } from "@/components/section-header-badge"
import { cn } from "@/lib/utils"
import { mailto, site } from "@/lib/site"
import { ContactForm } from "./contact-form"
import { CopyEmailButton } from "./copy-email-button"
import { CTA_LINK as LINK, CtaSentence } from "./cta-sentence"

/** Contact block used on Home and About. Keep id="contact": the header and every closing CTA link to it. */
export function ContactSection({ className }: { className?: string }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className={cn("scroll-mt-20 py-6 md:py-10", className)}>
      <div className="container max-w-[1025px] mx-auto px-4">
        <div className="bg-muted/80 rounded-3xl border border-muted/30 p-4 md:p-8">
          <div className="text-center space-y-3 mb-6 md:mb-8">
            <h2 id="contact-heading">
              <SectionHeaderBadge>Contact</SectionHeaderBadge>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground text-pretty">
              <CtaSentence />
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8 items-start">
            <div className="space-y-5 text-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-semibold text-base">
                  <Mail className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  Email
                </div>
                <a href={mailto} className={cn("block text-base break-all", LINK)}>
                  {site.email}
                </a>
                <CopyEmailButton />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 font-semibold text-base">
                  <MapPin className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  Location
                </div>
                <p className="text-muted-foreground">{site.location}. On-site in New England, remote anywhere.</p>
              </div>

              <div className="space-y-1">
                <div className="font-semibold text-base">Elsewhere</div>
                <ul className="flex flex-wrap gap-x-4 gap-y-1">
                  {site.socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative rounded-2xl border bg-card p-4 md:p-6 shadow-sm">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

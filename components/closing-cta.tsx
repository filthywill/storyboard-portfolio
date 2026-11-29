import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CtaSentence } from "@/components/contact/cta-sentence"
import { mailto } from "@/lib/site"

/** "Let's work together" block at the bottom of the Storyboards, Animation and Editing pages. */
export function ClosingCta() {
  return (
    <section aria-labelledby="closing-cta-heading" className="pt-4 pb-12">
      <div className="container max-w-[1025px] mx-auto px-4">
        <div className="rounded-3xl border bg-background px-6 py-8 md:px-10 md:py-10 text-center space-y-4">
          <h2 id="closing-cta-heading" className="text-2xl md:text-3xl font-bold tracking-tight">
            Let&apos;s work together
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
            <CtaSentence detailsHref="/#contact" />
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
            <Button asChild size="lg">
              <Link href="/#contact">Start a project</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={mailto}>Email me</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

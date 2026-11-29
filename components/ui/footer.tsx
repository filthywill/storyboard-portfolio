import Link from "next/link"
import { mailto, navLinks, site } from "@/lib/site"

const LINK = "text-muted-foreground hover:text-foreground transition-colors"

export function Footer() {
  return (
    <footer className="border-t py-10">
      <div className="container max-w-[1025px] mx-auto px-4">
        <div className="grid gap-8 sm:grid-cols-3 text-sm">
          <div className="space-y-1">
            <Link href="/" className="font-semibold text-base hover:text-primary transition-colors">
              {site.name}
            </Link>
            <p className="text-muted-foreground">{site.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-semibold mb-2">Work</h2>
            <ul className="space-y-1.5">
              <li>
                <Link href="/" className={LINK}>
                  Home
                </Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={LINK}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-semibold mb-2">Contact</h2>
            <ul className="space-y-1.5">
              <li>
                <a href={mailto} className={`${LINK} break-all`}>
                  {site.email}
                </a>
              </li>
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

        <div className="mt-8 text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

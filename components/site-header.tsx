"use client"

import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { navLinks } from "@/lib/site"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

/** Pages that render <ContactSection id="contact">. */
const PAGES_WITH_CONTACT = new Set(["/", "/about"])

/**
 * Shared site header. The Contact button is always visible (mobile included); it scrolls to the
 * contact section when the current page has one, and goes to /about#contact otherwise.
 */
export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const contactHref = PAGES_WITH_CONTACT.has(pathname) ? "#contact" : "/about#contact"

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-[1025px] mx-auto px-4 flex h-16 items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Will Samatis, home">
          <Image src="/logo.svg" alt="" width={48} height={48} className="rounded-md h-10 w-10 sm:h-12 sm:w-12" />
          <span className="font-bold text-lg sm:text-xl">Will Samatis</span>
        </Link>

        <div className="flex items-center gap-2 md:gap-6">
          {/* Desktop Navigation */}
          <nav aria-label="Main" className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className="hover:text-primary transition-colors aria-[current=page]:text-primary"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Button asChild size="sm" className="h-9 px-3 md:px-4">
            <Link href={contactHref} onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
          </Button>
          <ThemeToggle />

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-9 w-9"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div id="mobile-nav" className="md:hidden border-t bg-background">
          <nav aria-label="Main" className="flex flex-col space-y-4 p-4">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className="hover:text-primary transition-colors aria-[current=page]:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

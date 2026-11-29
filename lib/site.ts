/**
 * Site-wide facts and copy shared by the header, footer, home page, contact section and closing CTA.
 * Wording comes from the approved copy deck (docs/site-audit-and-plan.md, section 3). Don't add claims,
 * clients or numbers here that the owner hasn't confirmed.
 */

export const site = {
  name: "Will Samatis",
  /** Umbrella line: use it wherever the site introduces him. */
  tagline: "Storyboard Artist, Animator & Video Editor, Boston",
  email: "wsamatis@gmail.com",
  location: "Boston, MA",
  /** Owner-confirmed reply time used in the closing CTA and the form's success message. */
  replyTime: "1 business day",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/wsamatis" },
    { label: "Vimeo", href: "https://vimeo.com/filthywill" },
    { label: "Behance", href: "https://www.behance.net/wsamatis" },
  ],
} as const

export const mailto = `mailto:${site.email}`

/** Text-only "Selected clients" strip (owner-confirmed; logos only if rights are cleared). */
export const selectedClients = [
  "Red Bull",
  "Reebok",
  "Subway",
  "Under Armour",
  "Converse",
  "KIND",
  "SolidWorks",
  "Northeastern University",
  "Diebold Nixdorf",
  "Cancer Research Institute",
  "Microsoft",
  "American Tower",
] as const

/** "How I work" lines. Turnaround claims were deliberately left out at the owner's request. */
export const howIWork = [
  "15+ years in film, animation and commercial production.",
  "Work directly with agencies, in-house brand teams, production companies and campaigns.",
  "Boston-based; on-site in New England, remote anywhere.",
] as const

/** Header/footer navigation. */
export const navLinks = [
  { href: "/storyboards", label: "Storyboards" },
  { href: "/animation", label: "Animation" },
  { href: "/editing", label: "Editing" },
  { href: "/about", label: "About" },
] as const

/** Contact form project types. Must match the API route's schema. */
export const projectTypes = ["Storyboards", "Animation & Motion", "Editing", "Political", "Other"] as const
export type ProjectType = (typeof projectTypes)[number]

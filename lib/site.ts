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

/**
 * Canonical origin, no trailing slash. Set NEXT_PUBLIC_SITE_URL to override (e.g. a staging domain);
 * otherwise canonicals, OG URLs, the sitemap and JSON-LD all point at production.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://willsamatis.com").replace(/\/+$/, "")

/** Absolute URL for a site path ("/editing" → "https://willsamatis.com/editing"). */
export function absoluteUrl(path = "/"): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`
}

/** Structured-data facts (JSON-LD on the home page). Keep in step with the copy deck. */
export const jobTitles = ["Storyboard Artist", "Motion Graphics Designer", "Animator", "Video Editor"] as const
export const address = { locality: "Boston", region: "MA", country: "US" } as const
export const knowsAbout = [
  "Storyboarding",
  "Animatics",
  "Concept art",
  "Motion graphics",
  "2D animation",
  "3D animation",
  "Logo animation",
  "Visual effects",
  "Video editing",
  "Documentary editing",
  "Political ad editing",
] as const

/**
 * Per-page <title> and meta description (copy deck section 3, "SEO titles / descriptions").
 * Titles are used as-is (they already end in the name), bypassing the layout's "%s · Will Samatis" template.
 */
export const pageSeo = {
  "/": {
    title: "Will Samatis: Storyboard Artist & Animator, Boston",
    description:
      "Boston storyboard artist, motion designer and video editor. Boards, animation and edits for Red Bull, Reebok, Subway and agencies across New England.",
  },
  "/storyboards": {
    title: "Storyboard Artist in Boston · Will Samatis",
    description:
      "Commercial, film and animation storyboards by Will Samatis, including boards for Red Bull, Reebok and Subway. Available for agencies and productions.",
  },
  "/animation": {
    title: "Motion Graphics & Animation · Will Samatis",
    description:
      "2D/3D animation, motion graphics, logo animation and VFX for brands like Under Armour, KIND and SolidWorks. Boston-based motion designer.",
  },
  "/editing": {
    title: "Video Editor in Boston · Will Samatis",
    description:
      "Documentary, corporate, advertising, social and political ad editing. Boston video editor cutting for pace, clarity and message.",
  },
  "/about": {
    title: "About & Contact · Will Samatis",
    description:
      "Background, skills and contact details for Boston storyboard artist, animator and editor Will Samatis.",
  },
} as const
export type SeoPath = keyof typeof pageSeo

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

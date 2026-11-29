/**
 * Project types and small helpers, kept apart from the `projects` data in lib/projects.ts so client
 * components can import them without pulling every project into the browser bundle.
 * Server pages resolve their sections (lib/projects.ts) and pass only those projects down as props.
 */

export type Discipline = "storyboards" | "animation" | "editing" | "social"

export type ProjectVideo =
  /** `hash`: privacy hash of an unlisted video (vimeo.com/<id>/<hash>), sent as the embed's `h` parameter. */
  | { provider: "vimeo"; id: string; hash?: string }
  | { provider: "file"; src: string }

export type Project = {
  /** Unique, URL-safe id. Also the thumbnail filename for Vimeo-sourced thumbs (public/portfolio/thumbs/<slug>.jpg). */
  slug: string
  /** Title shown on the card. */
  title: string
  client?: string
  agency?: string
  /** What Will did on the project. Shown with the client in the caption under each card title. */
  roles: string[]
  discipline: Discipline
  year?: number
  /** Short line shown under the title on cards. May be "" (storyboard cards render an empty line). */
  description: string
  /** Label shown in the badge on featured cards (e.g. "Motion Graphics"). */
  category?: string
  /** Card image (JPG/PNG under public/). Social cards use a poster frame extracted from the preview clip. */
  thumbnail: string
  /** Image alt text. If it's just the title, projectImageAlt() builds a descriptive one from the data. */
  alt: string
  /** CSS object-position for the card image, when the default center crop cuts off faces or key text. */
  thumbnailPosition?: string
  /** Muted loop that plays while the card is hovered (desktop only; never loaded on touch devices). */
  previewVideo?: string
  /** If present, the modal plays this instead of showing `images`. */
  video?: ProjectVideo
  /** Pages shown in the modal when there is no video. */
  images?: string[]
  /** Storyboards: visible caption under the card title. */
  hoverText?: string
  /** Vimeo oEmbed `upload_date`, verbatim ("YYYY-MM-DD HH:mm:ss", Vimeo account time). */
  vimeoUploadDate?: string
  /** Vimeo oEmbed `duration`, in seconds. */
  durationSeconds?: number
}

/**
 * Grid layouts. Each maps to fixed Tailwind breakpoints in components/portfolio/grid-variants.ts.
 *  - featured : 1 → 2 cols @475 → 3 cols @685; an odd last card is centered while 2-up.
 *  - quad     : 1 → 2 @475 → 4 @768.
 *  - pair     : 1 → 2 @475.
 *  - trio     : 1 → 2 @475 → 3 @685; an odd last card is centered while 2-up.
 *  - auto     : storyboards; 1 → 2 @475 → (4 @768 if > 3 cards, else 3 @685); an odd last card is centered while 2-up.
 *  - social   : 1 → 2 @475 → 3 @685 → 4 @768.
 */
export type GridVariant = "featured" | "quad" | "pair" | "trio" | "auto" | "social"

/** Card typography/spacing presets; see components/portfolio/project-card.tsx. */
export type CardStyle = "featured" | "standard" | "compact" | "editing" | "editing-spaced" | "storyboard" | "social"

export type SectionDef = {
  /** Anchor id on the <section> (linked from the About page, e.g. /animation#motion-graphics). */
  id?: string
  /** Header badge text. Omit for a section with no header (Animation featured row). */
  title?: string
  slugs: string[]
  grid: GridVariant
  card: CardStyle
  /** For grid "auto": max width of a centered orphan card. */
  orphanMaxWidth?: 420 | 520
}

/** A section with its projects looked up, ready to hand to a client component. */
export type ResolvedSection = Omit<SectionDef, "slugs"> & { projects: Project[] }

const ROLE_PHRASE: Partial<Record<Discipline, string>> = { editing: "edited", social: "edited" }

/**
 * Descriptive alt text for a project's images, e.g. "Still from Innovation, motion graphics for
 * The Andover Companies by Will Samatis". A hand-written `alt` (anything other than the title) wins.
 */
export function projectImageAlt(p: Project): string {
  if (p.alt && p.alt !== p.title) return p.alt
  const name = p.title.replace(/ - /g, " ")
  if (p.discipline === "storyboards") {
    // "Reebok Boxing storyboard panels by …": skip "for <client>" when the title already names them.
    const forClient = p.client && !name.startsWith(p.client) ? ` for ${p.client}` : ""
    return `${name} storyboard panels${forClient} by Will Samatis`
  }
  const what = ROLE_PHRASE[p.discipline] ?? p.roles.join(" and ").toLowerCase()
  return `Still from ${name}, ${what}${p.client ? ` for ${p.client}` : ""} by Will Samatis`
}

/**
 * `hash` is the privacy hash of an unlisted video; without it the embed refuses to play.
 * `autoplay` is only for the modal (the click that opens it is the user gesture). Structured data
 * (lib/seo.ts) uses the plain URL.
 */
export function vimeoEmbedUrl(id: string, hash?: string, { autoplay = false }: { autoplay?: boolean } = {}): string {
  const h = hash ? `h=${hash}&` : ""
  const a = autoplay ? "autoplay=1&" : ""
  return `https://player.vimeo.com/video/${id}?${h}${a}badge=0&autopause=0&player_id=0&app_id=58479`
}

/** 72 → "1:12". */
export function formatDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}

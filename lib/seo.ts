import type { Metadata } from "next"
import { getProjects, reel, sections, vimeoEmbedUrl, type Project, type SectionDef } from "./projects"
import { absoluteUrl, address, jobTitles, knowsAbout, pageSeo, site, siteUrl, type SeoPath } from "./site"

// ───────────────────────────── Metadata ─────────────────────────────

/** Open Graph fields every page repeats (Next replaces, not merges, a page's `openGraph` with the layout's). */
export const openGraphDefaults = {
  type: "website",
  siteName: site.name,
  locale: "en_US",
} as const

/**
 * Title, description, canonical and OG/Twitter text for one route, from the copy deck table.
 * OG images come from each route's opengraph-image.tsx (Next adds them; setting `images` here would
 * override those). Every route needs its own file: a page that sets `openGraph` doesn't inherit the root's.
 */
export function pageMetadata(path: SeoPath): Metadata {
  const { title, description } = pageSeo[path]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { ...openGraphDefaults, title, description, url: path },
    twitter: { card: "summary_large_image", title, description },
  }
}

// ───────────────────────────── JSON-LD ─────────────────────────────

const PERSON_ID = `${siteUrl}/#person`
const SERVICE_ID = `${siteUrl}/#service`
const WEBSITE_ID = `${siteUrl}/#website`

const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: address.locality,
  addressRegion: address.region,
  addressCountry: address.country,
}

/**
 * Home page: the site itself (WebSite, which Google reads for the site name shown in results),
 * who he is (Person) and what he sells (ProfessionalService), linked by @id.
 */
export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: site.name,
        alternateName: ["Samatis", "samatis.com"],
        url: absoluteUrl("/"),
        inLanguage: "en-US",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: site.name,
        jobTitle: [...jobTitles],
        description: pageSeo["/"].description,
        url: absoluteUrl("/"),
        email: `mailto:${site.email}`,
        image: absoluteUrl("/icon.png"),
        address: postalAddress,
        sameAs: site.socials.map((s) => s.href),
        knowsAbout: [...knowsAbout],
      },
      {
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: `${site.name}: ${site.tagline}`,
        description: pageSeo["/"].description,
        url: absoluteUrl("/"),
        email: `mailto:${site.email}`,
        image: absoluteUrl("/opengraph-image"),
        address: postalAddress,
        areaServed: [
          { "@type": "City", name: "Boston" },
          { "@type": "Place", name: "New England" },
          "Remote",
        ],
        provider: { "@id": PERSON_ID },
      },
    ],
  }
}

/** "2026-11-29 15:28:46" (Vimeo account time, US Eastern) → "2026-11-29T15:28:46-05:00" (EDT dates get -04:00). */
export function toIsoDate(vimeoDate: string): string | undefined {
  const m = /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2})$/.exec(vimeoDate)
  if (!m) return undefined
  // Offset of America/New_York on that date. Reading the wall time as UTC is off by at most an hour,
  // which only matters within an hour of a DST switch.
  const tzName = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", timeZoneName: "longOffset" })
    .formatToParts(new Date(`${m[1]}T${m[2]}Z`))
    .find((p) => p.type === "timeZoneName")?.value
  const offset = tzName?.replace("GMT", "") || "-05:00"
  return `${m[1]}T${m[2]}${offset}`
}

/** 115 → "PT1M55S". */
export function toIsoDuration(seconds: number): string {
  return `PT${Math.floor(seconds / 60)}M${seconds % 60}S`
}

/** Built only from the project's title, client, roles and description. */
function videoDescription(p: Project): string {
  const sentence = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`)
  const roles = p.roles.join(", ")
  return [
    sentence(p.client ? `${p.title}, for ${p.client}` : p.title),
    roles && sentence(`${site.name}: ${roles}`),
    p.description && sentence(p.description),
  ]
    .filter(Boolean)
    .join(" ")
}

function videoObject(p: Project) {
  if (p.video?.provider !== "vimeo") return null
  return {
    "@type": "VideoObject",
    name: p.title,
    description: videoDescription(p),
    thumbnailUrl: absoluteUrl(p.thumbnail),
    embedUrl: vimeoEmbedUrl(p.video.id, p.video.hash),
    ...(p.vimeoUploadDate && { uploadDate: toIsoDate(p.vimeoUploadDate) }),
    ...(p.durationSeconds && { duration: toIsoDuration(p.durationSeconds) }),
  }
}

/** ItemList of a page's Vimeo-hosted videos, in page order. File-hosted (social) videos are skipped. */
export function videoListJsonLd(page: "animation" | "editing") {
  const pageSections: Record<string, SectionDef> = sections[page]
  const projects = Object.values(pageSections).flatMap((s) => getProjects(s.slugs))
  // The reel is embedded at the top of /animation.
  if (page === "animation") projects.unshift(reel)
  const videos = projects.map(videoObject).filter((v) => v !== null)
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: pageSeo[`/${page}`].title,
    url: absoluteUrl(`/${page}`),
    numberOfItems: videos.length,
    itemListElement: videos.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
  }
}

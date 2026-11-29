import type { MetadataRoute } from "next"
import { absoluteUrl, pageSeo, type SeoPath } from "@/lib/site"

/** Every public page (the routes in the copy deck's SEO table). lastModified is the build time. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return (Object.keys(pageSeo) as SeoPath[]).map((path) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }))
}

import type { MetadataRoute } from "next"
import { absoluteUrl } from "@/lib/site"

/** Search and AI crawlers named explicitly so the opt-in is unambiguous. */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
]

export default function robots(): MetadataRoute.Robots {
  const rule = { allow: "/", disallow: "/api/" }
  return {
    rules: [{ userAgent: "*", ...rule }, { userAgent: AI_CRAWLERS, ...rule }],
    sitemap: absoluteUrl("/sitemap.xml"),
  }
}

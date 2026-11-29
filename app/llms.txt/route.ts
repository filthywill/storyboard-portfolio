import { absoluteUrl, pageSeo, selectedClients, site } from "@/lib/site"

/**
 * /llms.txt: a plain-text summary for AI tools (llmstxt.org format). Built from lib/site.ts so the
 * client list and contact details can't drift from the site. Rendered once at build time.
 */
export const dynamic = "force-static"

const pages = [
  ["Home", "/", "overview, selected clients and contact"],
  ["Storyboards", "/storyboards", "commercial, film and animation storyboards"],
  ["Animation", "/animation", "motion graphics, 2D/3D animation, logo animation and VFX, plus the motion reel"],
  ["Editing", "/editing", "documentary, corporate, advertising, social and political ad editing"],
  ["About", "/about", "background, skills and contact"],
] as const satisfies readonly (readonly [string, keyof typeof pageSeo, string])[]

export function GET() {
  const body = `# ${site.name}

> ${site.name} is a storyboard artist, motion graphics designer, animator and video editor based in ${site.location}, with 15+ years in film, animation and commercial production. He works directly with agencies, in-house brand teams, production companies and campaigns: on-site in New England, remote anywhere.

## Disciplines

- Storyboards: shooting boards, animatics and concept frames for commercials, film and animation.
- Motion & animation: 2D/3D animation, motion graphics, logo animation and VFX.
- Video editing: documentary, corporate, advertising, social and political spots.

## Selected clients

${selectedClients.join(", ")}

## Pages

${pages.map(([label, path, blurb]) => `- [${label}](${absoluteUrl(path)}): ${blurb}`).join("\n")}

## Contact

- Email: ${site.email}
${site.socials.map((s) => `- ${s.label}: ${s.href}`).join("\n")}
`
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}

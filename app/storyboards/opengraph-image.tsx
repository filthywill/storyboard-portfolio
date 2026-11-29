import { ogSize, renderOgImage } from "@/lib/og-image"

export const alt = "Storyboard panels by Will Samatis for Red Bull's Boston's Got Wings"
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({
    image: "/portfolio/BGW_panels_final_web.jpg",
    title: "Storyboard Artist for Commercials, Film & Animation",
    kicker: "Storyboards",
  })
}

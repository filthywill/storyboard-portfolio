import { ogSize, renderOgImage } from "@/lib/og-image"

export const alt = "Will Samatis, storyboard artist, animator and video editor in Boston"
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({
    image: "/portfolio/thumbs/reel-poster-v2.jpg",
    title: "Storyboards, animation and edits, from one artist.",
    kicker: "Storyboard Artist · Animator · Video Editor",
  })
}

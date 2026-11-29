import { ogSize, renderOgImage } from "@/lib/og-image"

export const alt = "Still from Converse Newline, edited by Will Samatis"
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({
    image: "/portfolio/converse-newline.jpg",
    title: "Video Editor: Documentary, Commercial & Political",
    kicker: "Video Editing",
  })
}

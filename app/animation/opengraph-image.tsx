import { ogSize, renderOgImage } from "@/lib/og-image"

export const alt = "Still from Under Armour Women's Fit Collection, visual effects by Will Samatis"
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({
    image: "/portfolio/thumbs/womens-fit-collection.jpg",
    title: "Motion Graphics Designer & Animator",
    kicker: "Motion & Animation",
  })
}

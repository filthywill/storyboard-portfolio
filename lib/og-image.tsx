import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { site } from "./site"

export const ogSize = { width: 1200, height: 630 }

/** A public/ image as a data URL (next/og can't fetch relative paths at build time). */
async function publicImage(path: string): Promise<string> {
  const bytes = await readFile(join(process.cwd(), "public", path))
  const type = path.endsWith(".png") ? "image/png" : "image/jpeg"
  return `data:${type};base64,${bytes.toString("base64")}`
}

/**
 * 1200×630 social card: a portfolio image, darkened toward the bottom, with the title and tagline
 * overlaid. `position` is the CSS object-position for the cover crop.
 */
export async function renderOgImage({
  image,
  title,
  kicker,
  position = "center",
}: {
  image: string
  title: string
  kicker: string
  position?: string
}) {
  const src = await publicImage(image)
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", position: "relative", background: "#111" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          width={ogSize.width}
          height={ogSize.height}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: position }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "56px 64px",
            backgroundImage: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.9) 100%)",
            color: "white",
          }}
        >
          <div style={{ fontSize: 28, letterSpacing: 2, textTransform: "uppercase", opacity: 0.85 }}>{kicker}</div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, marginTop: 12, maxWidth: 1000 }}>{title}</div>
          <div style={{ fontSize: 30, marginTop: 20, opacity: 0.9 }}>{`${site.name} · ${site.location}`}</div>
        </div>
      </div>
    ),
    ogSize,
  )
}

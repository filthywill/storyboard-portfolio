"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import { Play } from "lucide-react"
import { BLUR_DATA_URL } from "@/components/portfolio/blur"

const VIMEO_ORIGIN = "https://player.vimeo.com"
/** Muted background loop, as the pages had before. */
const LOOP_PARAMS = "autoplay=1&loop=1&autopause=0&muted=1&title=0&byline=0&portrait=0"
/** Reduced motion: nothing moves until the visitor presses play, then it plays with sound. */
const CLICK_PARAMS = "autoplay=1&autopause=0&title=0&byline=0&portrait=0"
/** If the player never reports playback (blocked messages, slow network), show it anyway after this. */
const REVEAL_FALLBACK_MS = 4000

/**
 * Hero reel facade. The poster is a plain <Image> (the LCP element); the Vimeo player (~1 MB of JS
 * plus video) only mounts once the page has finished loading, the browser is idle and the reel is
 * on screen. The iframe stays transparent until Vimeo reports playback, so the poster never flashes
 * to black. With prefers-reduced-motion the poster stays put with a play button instead.
 */
export function ReelEmbed({
  videoId,
  poster,
  title,
  duration,
  priority = false,
  children,
}: {
  videoId: string
  poster: string
  /** iframe title / play button label. */
  title: string
  /** "1:12", shown on the reduced-motion play button. */
  duration?: string
  /**
   * Preload the poster with high priority. Only where it's the LCP element (Animation's hero); on About
   * the copy is the LCP, and a high-priority poster just competes with the font and CSS.
   */
  priority?: boolean
  /** Overlays (e.g. the "Animation Reel" badge). */
  children?: ReactNode
}) {
  const boxRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [mode, setMode] = useState<"poster" | "loop" | "click">("poster")
  const [reducedMotion, setReducedMotion] = useState(false)
  const [revealed, setRevealed] = useState(false)

  // Decide when to mount the looping player: after load + idle + in view, never with reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReducedMotion(true)
      return
    }
    let cancelled = false
    let idleId: number | undefined
    let observer: IntersectionObserver | undefined

    const whenInView = () => {
      const el = boxRef.current
      if (!el || cancelled) return
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer?.disconnect()
            if (!cancelled) setMode("loop")
          }
        },
        { rootMargin: "200px" },
      )
      observer.observe(el)
    }
    const whenIdle = () => {
      // Safari has no requestIdleCallback.
      if (typeof window.requestIdleCallback === "function") idleId = window.requestIdleCallback(whenInView, { timeout: 2000 })
      else idleId = window.setTimeout(whenInView, 200)
    }

    if (document.readyState === "complete") whenIdle()
    else window.addEventListener("load", whenIdle, { once: true })

    return () => {
      cancelled = true
      window.removeEventListener("load", whenIdle)
      observer?.disconnect()
      if (idleId !== undefined) {
        if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleId)
        window.clearTimeout(idleId)
      }
    }
  }, [])

  // Fade the player in once it's actually playing (Vimeo postMessage API), with a timed fallback.
  useEffect(() => {
    if (mode === "poster") return
    const post = (method: string, value: string) =>
      iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ method, value }), VIMEO_ORIGIN)

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== VIMEO_ORIGIN || e.source !== iframeRef.current?.contentWindow) return
      let data: { event?: string }
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : e.data
      } catch {
        return
      }
      if (data?.event === "ready") {
        post("addEventListener", "timeupdate")
        post("addEventListener", "playProgress")
      } else if (data?.event === "timeupdate" || data?.event === "playProgress") {
        setRevealed(true)
        post("removeEventListener", "timeupdate")
        post("removeEventListener", "playProgress")
      }
    }
    window.addEventListener("message", onMessage)
    const fallback = window.setTimeout(() => setRevealed(true), REVEAL_FALLBACK_MS)
    return () => {
      window.removeEventListener("message", onMessage)
      window.clearTimeout(fallback)
    }
  }, [mode])

  const params = mode === "click" ? CLICK_PARAMS : LOOP_PARAMS

  return (
    <div ref={boxRef} className="relative aspect-video rounded-2xl overflow-hidden bg-muted">
      <Image
        src={poster}
        alt=""
        fill
        priority={priority}
        loading="eager"
        sizes="(max-width: 767px) 100vw, 480px"
        className="object-cover"
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
      />

      {mode !== "poster" && (
        <iframe
          ref={iframeRef}
          src={`${VIMEO_ORIGIN}/video/${videoId}?${params}`}
          className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${revealed ? "opacity-100" : "opacity-0"}`}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title={title}
        />
      )}

      {mode === "poster" && reducedMotion && (
        <button
          type="button"
          onClick={() => setMode("click")}
          aria-label={`Play ${title}${duration ? ` (${duration})` : ""}`}
          className="group absolute inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-neutral-900 shadow-lg transition-transform group-hover:scale-[1.03]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-white">
              <Play className="h-3.5 w-3.5 translate-x-px fill-current" aria-hidden="true" />
            </span>
            Play reel{duration ? ` · ${duration}` : ""}
          </span>
        </button>
      )}

      {children}
    </div>
  )
}

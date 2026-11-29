"use client"

import type React from "react"
import { useCallback, useEffect, useId, useRef, useState } from "react"
import Image, { getImageProps } from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { projectImageAlt, vimeoEmbedUrl, type Project } from "@/lib/project-types"
import { BLUR_DATA_URL } from "./blur"

/** Minimum swipe distance in px. */
const MIN_SWIPE = 50

/** The dialog is max-w-6xl (1152px) inside p-4. Shared by the <Image> and the preloader so both pick the same file. */
const PAGE_SIZES = "(max-width: 1184px) calc(100vw - 32px), 1152px"
const PAGE_QUALITY = 90

/** Warm the cache with the exact optimized variant the modal's <Image> will request. */
function preloadPage(src: string) {
  const { props } = getImageProps({ src, alt: "", fill: true, sizes: PAGE_SIZES, quality: PAGE_QUALITY })
  const img = new window.Image()
  if (props.srcSet) img.srcset = props.srcSet
  if (props.sizes) img.sizes = props.sizes
  img.src = props.src
}

/**
 * Open/close state for a page's MediaModal. Remembers which card opened it so focus can go back
 * there on close.
 */
export function useProjectModal() {
  const [project, setProject] = useState<Project | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const open = useCallback((p: Project, trigger: HTMLElement) => {
    triggerRef.current = trigger
    setProject(p)
    // Preload every page so paging is instant.
    p.images?.forEach(preloadPage)
  }, [])

  const close = useCallback(() => {
    setProject(null)
    const trigger = triggerRef.current
    triggerRef.current = null
    // Wait for the dialog to unmount before moving focus back.
    requestAnimationFrame(() => trigger?.focus({ preventScroll: true }))
  }, [])

  return { project, open, close }
}

export function MediaModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  if (!project) return null
  // Keyed so paging state resets for each project.
  return <MediaModalInner key={project.slug} project={project} onClose={onClose} />
}

function MediaModalInner({ project, onClose }: { project: Project; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()

  const images = project.images ?? [project.thumbnail]
  const hasVideo = !!project.video
  const paged = images.length > 1 && !hasVideo
  const canPrev = index > 0
  const canNext = index < images.length - 1

  const prev = useCallback(() => setIndex((i) => (i > 0 ? i - 1 : i)), [])
  const next = useCallback(() => setIndex((i) => (i < images.length - 1 ? i + 1 : i)), [images.length])

  // Focus into the dialog and lock body scroll while open.
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  // Keyboard: Escape closes, arrows page, Tab stays inside the dialog.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onClose()
      } else if (paged && e.key === "ArrowLeft") {
        e.preventDefault()
        prev()
      } else if (paged && e.key === "ArrowRight") {
        e.preventDefault()
        next()
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusables = [
          ...dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), iframe, video[controls], [href], [tabindex]:not([tabindex="-1"])',
          ),
        ]
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        const active = document.activeElement
        if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [onClose, paged, prev, next])

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null) // otherwise the swipe is fired even with usual touch events
    setTouchStart(e.targetTouches[0].clientX)
  }
  const onTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX)
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    if (distance > MIN_SWIPE && canNext) next()
    if (distance < -MIN_SWIPE && canPrev) prev()
  }

  const stop = (fn: () => void) => (e: React.MouseEvent) => {
    e.stopPropagation()
    fn()
  }

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-w-6xl max-h-[90vh] w-full h-full"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <h2 id={titleId} className="sr-only">
          {project.title}
        </h2>

        <button
          ref={closeRef}
          type="button"
          aria-label="Close"
          onClick={stop(onClose)}
          className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/75 text-white rounded-full p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="h-6 w-6" />
        </button>

        {paged && (
          <>
            <button
              type="button"
              aria-label="Previous page"
              onClick={stop(prev)}
              disabled={!canPrev}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/75 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full p-3 md:p-2 transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="h-8 w-8 md:h-6 md:w-6" />
            </button>
            <button
              type="button"
              aria-label="Next page"
              onClick={stop(next)}
              disabled={!canNext}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/75 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full p-3 md:p-2 transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="h-8 w-8 md:h-6 md:w-6" />
            </button>

            <div
              className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-black/50 text-white px-3 py-1 rounded-full text-sm"
              aria-live="polite"
            >
              Page {index + 1} of {images.length}
            </div>
          </>
        )}

        <div className="relative w-full h-full">
          {project.video ? (
            <div className="w-full h-full">
              {project.video.provider === "file" ? (
                <video
                  src={project.video.src}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  playsInline
                  title={project.title}
                />
              ) : (
                <iframe
                  src={vimeoEmbedUrl(project.video.id, project.video.hash, { autoplay: true })}
                  className="w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title={project.title}
                />
              )}
            </div>
          ) : (
            <>
              <Image
                src={images[index]}
                alt={`${projectImageAlt(project)}, page ${index + 1} of ${images.length}`}
                fill
                className="object-contain"
                onClick={(e) => e.stopPropagation()}
                priority
                quality={PAGE_QUALITY}
                sizes={PAGE_SIZES}
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
              />

              {/* Invisible tap zones for mobile paging */}
              {images.length > 1 && (
                <>
                  {canPrev && <div className="absolute left-0 top-0 w-1/3 h-full z-5 md:hidden" onClick={stop(prev)} />}
                  {canNext && <div className="absolute right-0 top-0 w-1/3 h-full z-5 md:hidden" onClick={stop(next)} />}
                </>
              )}
            </>
          )}
        </div>

        {paged && (
          <>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex space-x-3 md:space-x-2">
              {images.map((_src, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to page ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={stop(() => setIndex(i))}
                  className={`w-4 h-4 md:w-3 md:h-3 rounded-full transition-all touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    i === index ? "bg-foreground scale-110" : "bg-foreground/50 hover:bg-foreground/75"
                  }`}
                />
              ))}
            </div>

            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 bg-black/50 text-white px-3 py-1 rounded-full text-xs md:hidden opacity-60">
              Swipe or tap sides to navigate
            </div>
          </>
        )}
      </div>
    </div>
  )
}

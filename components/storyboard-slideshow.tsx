"use client"

import { useState, useEffect } from "react"
import Image, { getImageProps } from "next/image"
import { BLUR_DATA_URL } from "@/components/portfolio/blur"

const storyboardImages = [
  { src: "/storyboards/01.png", alt: "Character interaction storyboard panels" },
  { src: "/storyboards/02.png", alt: "Boxing gym training sequence" },
  { src: "/storyboards/03.png", alt: "Car interior dashboard close-ups" },
  { src: "/storyboards/04.png", alt: "Chess game dramatic perspective" },
  { src: "/storyboards/05.png", alt: "Car interior and exterior scenes" },
  { src: "/storyboards/06.png", alt: "Family restaurant and character reactions" },
  { src: "/storyboards/07.png", alt: "Car interior with child character" },
  { src: "/storyboards/10.png", alt: "Living room scenes with animated character" },
  { src: "/storyboards/11.png", alt: "Outdoor sports scene with multiple characters" },
  { src: "/storyboards/12.png", alt: "Crowd scene with character interaction" },
]

/** Half of the 1025px container at md+, full width below. Shared with the preloader so both fetch the same file. */
const SIZES = "(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 480px"
const QUALITY = 85

/** Load the same optimized variant the <Image> uses (not the original), so the browser cache serves both. */
function loadSlide(src: string, onload: () => void, onerror: () => void) {
  const { props } = getImageProps({ src, alt: "", fill: true, sizes: SIZES, quality: QUALITY })
  const img = new window.Image()
  img.onload = onload
  img.onerror = onerror
  if (props.srcSet) img.srcset = props.srcSet
  if (props.sizes) img.sizes = props.sizes
  img.src = props.src
}

export default function StoryboardSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [scalingImages, setScalingImages] = useState<Set<number>>(new Set())
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [isReady, setIsReady] = useState(false)

  // Preload images with better coordination
  useEffect(() => {
    const preloadImages = async () => {
      // Preload first 4 images for smooth initial experience
      const imagesToPreload = storyboardImages.slice(0, 4)
      
      const preloadPromises = imagesToPreload.map((image, index) => {
        return new Promise<boolean>((resolve) => {
          loadSlide(
            image.src,
            () => {
              setLoadedImages(prev => new Set(prev).add(index))
              resolve(true)
            },
            () => resolve(false),
          )
        })
      })

      // Wait for at least the first image to load before starting animations
      const results = await Promise.all(preloadPromises)
      if (results[0]) { // First image loaded successfully
        setIsInitialLoad(false)
        setIsReady(true)
        // Start scaling the first image after a brief delay to ensure smooth transition
        setTimeout(() => {
          setScalingImages(new Set([0]))
        }, 100)
      }
    }

    preloadImages()
  }, [])

  // Preload next image when current image changes
  useEffect(() => {
    if (!isReady) return

    const nextIndex = (currentIndex + 1) % storyboardImages.length
    if (!loadedImages.has(nextIndex)) {
      loadSlide(
        storyboardImages[nextIndex].src,
        () => setLoadedImages(prev => new Set(prev).add(nextIndex)),
        () => {},
      )
    }
  }, [currentIndex, loadedImages, isReady])

  // Main animation loop with better timing coordination
  useEffect(() => {
    if (!isReady || isHovered) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1 >= storyboardImages.length ? 0 : prevIndex + 1

        // Start scaling the new image with coordinated timing
        setScalingImages((prev) => new Set(prev).add(nextIndex))

        // Stop scaling the previous image after the fade transition completes
        setTimeout(() => {
          setScalingImages((prev) => {
            const newSet = new Set(prev)
            newSet.delete(prevIndex)
            return newSet
          })
        }, 2000) // Match the fade transition duration

        return nextIndex
      })
    }, 4500) // 4.5 seconds per image

    return () => clearInterval(interval)
  }, [isHovered, isReady])

  return (
    <div
      className="relative w-full aspect-video rounded-2xl overflow-hidden bg-muted"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Loading placeholder for initial load */}
      {isInitialLoad && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <div className="animate-pulse flex space-x-2">
            <div className="w-3 h-3 bg-muted-foreground/30 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-muted-foreground/30 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-muted-foreground/30 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      )}

      {storyboardImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transitionDuration: isInitialLoad ? "0ms" : "2000ms",
          }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className={`object-cover transition-transform ease-linear ${
              scalingImages.has(index) ? "scale-[1.03]" : "scale-100"
            }`}
            style={{
              transitionDuration: scalingImages.has(index) ? "4500ms" : "0ms",
            }}
            priority={index === 0}
            loading={index < 4 ? "eager" : "lazy"}
            quality={QUALITY}
            sizes={SIZES}
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
          />
        </div>
      ))}

      {/* Subtle progress indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 opacity-60">
        {storyboardImages.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-foreground scale-110" : "bg-foreground/50 hover:bg-foreground/75"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

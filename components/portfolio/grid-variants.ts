import type { GridVariant } from "@/lib/project-types"

/**
 * Exact grid classes for each section layout. These reproduce the per-section markup the pages
 * used before the P1 refactor; change them here, not in pages.
 *
 * "Orphan" = the last card when the section has an odd number of cards. In layouts that go 2-up
 * before going 3-up, that card is centered (and width-capped) while the grid is 2 columns wide.
 */
export type GridClasses = {
  grid: string
  /** If set, every card is wrapped in a div with this class (featured row). */
  wrapper?: string
  orphanWrapper?: string
  orphanCard?: string
}

const ORPHAN_AUTO: Record<420 | 520, string> = {
  520: "min-[475px]:col-span-2 min-[475px]:justify-self-center min-[475px]:w-full min-[475px]:max-w-[520px] min-[685px]:col-span-1 min-[685px]:justify-self-auto min-[685px]:max-w-none",
  420: "min-[475px]:col-span-2 min-[475px]:justify-self-center min-[475px]:w-full min-[475px]:max-w-[420px] min-[685px]:col-span-1 min-[685px]:justify-self-auto min-[685px]:max-w-none",
}

export function gridClasses(variant: GridVariant, count: number, orphanMaxWidth: 420 | 520 = 520): GridClasses {
  switch (variant) {
    case "featured":
      return {
        grid: "grid grid-cols-1 min-[475px]:grid-cols-2 min-[685px]:grid-cols-3 gap-4",
        wrapper: "h-full",
        orphanWrapper:
          "min-[475px]:max-[684px]:col-span-2 min-[475px]:max-[684px]:flex min-[475px]:max-[684px]:justify-center",
        orphanCard: "min-[475px]:max-[684px]:w-full min-[475px]:max-[684px]:max-w-[480px]",
      }
    case "quad":
      return { grid: "grid grid-cols-1 min-[475px]:grid-cols-2 min-[768px]:grid-cols-4 gap-4" }
    case "pair":
      return { grid: "grid grid-cols-1 min-[475px]:grid-cols-2 gap-4" }
    case "trio":
      return {
        grid: "grid gap-4 grid-cols-1 min-[475px]:grid-cols-2 min-[685px]:grid-cols-3",
        orphanCard:
          "min-[475px]:max-[684px]:col-span-2 min-[475px]:max-[684px]:justify-self-center min-[475px]:max-[684px]:w-full min-[475px]:max-[684px]:max-w-[520px] min-[685px]:col-span-1",
      }
    case "auto":
      return {
        grid: `grid gap-3 grid-cols-1 min-[475px]:grid-cols-2 ${count > 3 ? "min-[768px]:grid-cols-4" : "min-[685px]:grid-cols-3"}`,
        orphanCard: ORPHAN_AUTO[orphanMaxWidth],
      }
    case "social":
      return { grid: "grid grid-cols-1 min-[475px]:grid-cols-2 min-[685px]:grid-cols-3 min-[768px]:grid-cols-4 gap-4" }
  }
}

/**
 * `sizes` for a card image, matching the grid breakpoints above. Widths are what the card actually
 * renders at: the page container is 1025px with padding, so a 4-up card is ~240px, 3-up ~320px,
 * 2-up ~480px. Getting this right is what lets next/image send a ~250-640px file instead of the original.
 */
export function cardImageSizes(
  variant: GridVariant,
  count: number,
  {
    orphan = false,
    orphanMaxWidth = 520,
    split = false,
    zoom = 1,
    desktopCrop = 1,
  }: {
    /** Odd last card, centered and width-capped while the grid is 2-up. */
    orphan?: boolean
    /** Grid "auto": the section's orphanMaxWidth. */
    orphanMaxWidth?: number
    /** Section sits in a half-width column at >= 1024px (Editing's Corporate/Advertising pair). */
    split?: boolean
    /** CSS scale applied to the image (storyboard cards are zoomed 1.5x). */
    zoom?: number
    /**
     * Extra factor for the fixed-px (desktop) widths, where the card box is 4:3 and object-cover
     * crops wide images, so fewer source pixels span the card. Below 768px the box is 2:1 and wide
     * storyboard panels fit, so the vw widths only use `zoom`.
     */
    desktopCrop?: number
  } = {},
): string {
  const vw = (n: number) => `${Math.round(n * zoom)}vw`
  const px = (n: number) => `${Math.round(n * zoom * desktopCrop)}px`
  const twoUp = (max: number) => (orphan ? px(max) : vw(50))
  const one = `(max-width: 474px) ${vw(100)}`
  switch (variant) {
    case "quad":
      return `${one}, (max-width: 767px) ${vw(50)}, ${px(240)}`
    case "pair":
      return split
        ? `${one}, (max-width: 1023px) ${vw(50)}, ${px(240)}`
        : `${one}, (max-width: 1023px) ${vw(50)}, ${px(480)}`
    case "featured":
      return `${one}, (max-width: 684px) ${twoUp(480)}, ${px(320)}`
    case "trio":
      return `${one}, (max-width: 684px) ${twoUp(520)}, ${px(320)}`
    case "auto":
      return count > 3
        ? `${one}, (max-width: 767px) ${vw(50)}, ${px(240)}`
        : `${one}, (max-width: 684px) ${twoUp(520)}, ${px(320)}`
    case "social":
      return `${one}, (max-width: 684px) ${vw(50)}, (max-width: 767px) ${vw(34)}, ${px(240)}`
  }
}

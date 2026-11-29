import type { GridVariant } from "@/lib/projects"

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

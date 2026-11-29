import { mailto, site } from "@/lib/site"

export const CTA_LINK = "underline underline-offset-4 hover:text-primary transition-colors"

/**
 * Closing CTA sentence from the copy deck. `detailsHref` links "send a few details" to the form
 * when the form is on another page.
 */
export function CtaSentence({ detailsHref }: { detailsHref?: string }) {
  return (
    <>
      Have a project that needs boards, motion or an edit? Email{" "}
      <a href={mailto} className={CTA_LINK}>
        {site.email}
      </a>{" "}
      or{" "}
      {detailsHref ? (
        <a href={detailsHref} className={CTA_LINK}>
          send a few details
        </a>
      ) : (
        "send a few details"
      )}{" "}
      and I&apos;ll get back to you within {site.replyTime}.
    </>
  )
}

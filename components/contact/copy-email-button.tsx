"use client"

import { Copy } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"

export function CopyEmailButton() {
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email)
      toast.success("Email address copied", { description: site.email })
    } catch {
      toast.error("Couldn't copy", { description: `The address is ${site.email}` })
    }
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={copy} className="gap-1.5">
      <Copy className="h-4 w-4" aria-hidden="true" />
      Copy email
    </Button>
  )
}

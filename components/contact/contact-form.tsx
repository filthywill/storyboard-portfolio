"use client"

import { useId, useState, type FormEvent } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { projectTypes, site } from "@/lib/site"

const FALLBACK_ERROR = `Sorry, your message could not be sent. Please email ${site.email} instead.`

/** Same look as <Input>, for the native <select>. */
const SELECT_CLASSES =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"

/** Short project inquiry form. Posts JSON to /api/email; field names must match that route's schema. */
export function ContactForm() {
  const [sending, setSending] = useState(false)
  const id = useId()
  const f = (name: string) => `${id}-${name}`

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))

    setSending(true)
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { message?: string } | null
        toast.error("Message not sent", { description: body?.message || FALLBACK_ERROR })
        return
      }
      form.reset()
      toast.success("Message sent", { description: `Thanks! I'll get back to you within ${site.replyTime}.` })
    } catch {
      toast.error("Message not sent", { description: FALLBACK_ERROR })
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-label="Project inquiry">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={f("name")}>Name</Label>
          <Input id={f("name")} name="name" autoComplete="name" required maxLength={200} />
        </div>
        <div className="space-y-2">
          <Label htmlFor={f("email")}>Email</Label>
          <Input id={f("email")} name="email" type="email" autoComplete="email" required maxLength={254} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={f("projectType")}>Project type</Label>
          <select id={f("projectType")} name="projectType" required defaultValue="" className={SELECT_CLASSES}>
            <option value="" disabled>
              Choose one
            </option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor={f("timeline")}>
            Timeline <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input id={f("timeline")} name="timeline" maxLength={200} placeholder="e.g. Boards by mid-March" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor={f("details")}>Project details</Label>
        <Textarea
          id={f("details")}
          name="details"
          required
          maxLength={5000}
          rows={5}
          placeholder="What's the project, and what do you need from me?"
        />
      </div>

      {/* Honeypot: off-screen and hidden from assistive tech. People leave it empty; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={f("website")}>Website</label>
        <input id={f("website")} name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      </div>

      <Button type="submit" disabled={sending}className="w-full sm:w-auto">
        {sending ? "Sending…" : "Send message"}
      </Button>
    </form>
  )
}

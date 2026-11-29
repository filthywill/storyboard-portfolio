import { type NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import * as z from "zod"
import { projectTypes, site } from "@/lib/site"

const sendEmailSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(200),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  projectType: z.enum(projectTypes, { message: "Choose a project type." }),
  timeline: z.string().trim().max(200).optional(),
  details: z.string().trim().min(1, "Project details are required.").max(5000),
  /** Honeypot: hidden from people, filled in by bots. Must be empty. */
  website: z.string().max(500).optional(),
})

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 })
  }

  const parsed = sendEmailSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please check the form and try again.", errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    )
  }

  const { name, email, projectType, timeline, details, website } = parsed.data
  if (website) {
    // Honeypot tripped: reject without saying why.
    return NextResponse.json({ message: "Invalid request." }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set; cannot send contact email.")
    return NextResponse.json(
      { message: `Sorry, the form isn't working right now. Please email ${site.email} instead.` },
      { status: 500 },
    )
  }

  const e = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    projectType: escapeHtml(projectType),
    timeline: timeline ? escapeHtml(timeline) : "Not given",
    details: escapeHtml(details).replace(/\r?\n/g, "<br>"),
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // This will be the sender address seen by the recipient.
      to: [site.email],
      // Subject is plain text; strip line breaks so it can't be used for header injection.
      subject: `New ${projectType} inquiry from ${name}`.replace(/[\r\n]+/g, " "),
      replyTo: email,
      html: `
        <h1>New Project Inquiry</h1>
        <p><strong>Name:</strong> ${e.name}</p>
        <p><strong>Email:</strong> ${e.email}</p>
        <p><strong>Project type:</strong> ${e.projectType}</p>
        <p><strong>Timeline:</strong> ${e.timeline}</p>
        <p><strong>Details:</strong></p>
        <p>${e.details}</p>
      `,
    })
    if (error) throw error

    return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 })
  } catch (error) {
    console.error("Error sending email:", error)
    return NextResponse.json(
      { message: `Sorry, your message could not be sent. Please email ${site.email} instead.` },
      { status: 500 },
    )
  }
}

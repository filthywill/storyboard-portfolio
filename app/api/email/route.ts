import { type NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import * as z from "zod"

const resend = new Resend(process.env.RESEND_API_KEY)

const sendEmailSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(100),
  lastName: z.string().trim().min(1, "Last name is required.").max(100),
  email: z.string().trim().email().max(254),
  projectType: z.string().trim().min(1, "Project type is required.").max(100),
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
      { message: "Validation error", errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    )
  }

  const { firstName, lastName, email, projectType, details, website } = parsed.data
  if (website) {
    // Honeypot tripped: reject without saying why.
    return NextResponse.json({ message: "Invalid request." }, { status: 400 })
  }

  const e = {
    firstName: escapeHtml(firstName),
    lastName: escapeHtml(lastName),
    email: escapeHtml(email),
    projectType: escapeHtml(projectType),
    details: escapeHtml(details).replace(/\r?\n/g, "<br>"),
  }

  try {
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // This will be the sender address seen by the recipient.
      to: ["wsamatis@gmail.com"],
      // Subject is plain text; strip line breaks so it can't be used for header injection.
      subject: `New Project Inquiry from ${firstName} ${lastName}`.replace(/[\r\n]+/g, " "),
      replyTo: email,
      html: `
        <h1>New Project Inquiry</h1>
        <p><strong>Name:</strong> ${e.firstName} ${e.lastName}</p>
        <p><strong>Email:</strong> ${e.email}</p>
        <p><strong>Project Type:</strong> ${e.projectType}</p>
        <p><strong>Details:</strong></p>
        <p>${e.details}</p>
      `,
    })
    if (error) throw error

    return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 })
  } catch (error) {
    console.error("Error sending email:", error)
    return NextResponse.json({ message: "Sorry, your message could not be sent. Please try again later." }, { status: 500 })
  }
}

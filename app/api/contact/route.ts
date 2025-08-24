import { NextResponse } from "next/server"
import { getContactInfo } from "@/lib/database"
import { sendContactNotification } from "@/lib/email-service"

export async function GET() {
  try {
    console.log("[v0] Fetching contact info from database...")
    const contactInfo = await getContactInfo()
    console.log("[v0] Contact info fetched successfully:", contactInfo.length, "items")
    return NextResponse.json(contactInfo)
  } catch (error) {
    console.error("[v0] Error fetching contact info:", error)
    return NextResponse.json([])
  }
}

export async function POST(request: Request) {
  try {
    console.log("[v0] Contact form submission received")
    const { name, email, subject, message } = await request.json()

    // Validate required fields
    if (!name || !email || !subject || !message) {
      console.log("[v0] Missing required fields")
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      console.log("[v0] Invalid email format")
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    console.log("[v0] Sending email notification...")
    const emailResult = await sendContactNotification({ name, email, subject, message })

    if (!emailResult.success) {
      console.error("[v0] Email notification failed:", emailResult.error)
      return NextResponse.json(
        {
          error: "Failed to send your message. Please try again or contact us directly.",
        },
        { status: 500 },
      )
    }

    console.log("[v0] Email notification sent successfully")

    return NextResponse.json({
      success: true,
      message: "Message sent successfully!",
    })
  } catch (error) {
    console.error("[v0] Error processing contact form:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

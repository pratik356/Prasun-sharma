import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    console.log("[v0] Fetching resume from database...")
    const supabase = createClient()

    const { data, error } = await supabase
      .from("portfolio_sections")
      .select("content")
      .eq("section_name", "resume")
      .maybeSingle()

    console.log("[v0] Resume query result:", { data, error })

    if (error) {
      console.error("[v0] Database error:", error)
      throw error
    }

    const resumeUrl = data?.content || null
    console.log("[v0] Returning resume URL:", resumeUrl)

    return NextResponse.json({
      resume_url: resumeUrl,
    })
  } catch (error) {
    console.error("[v0] Error fetching resume:", error)
    return NextResponse.json({ resume_url: null })
  }
}

export async function POST(request: Request) {
  try {
    console.log("[v0] POST request received for resume link")
    const { resume_url } = await request.json()
    console.log("[v0] Resume URL received:", resume_url)

    if (!resume_url) {
      console.log("[v0] Error: Resume URL is missing")
      return NextResponse.json({ error: "Resume URL is required" }, { status: 400 })
    }

    // Validate URL format
    try {
      new URL(resume_url)
      console.log("[v0] URL validation passed")
    } catch {
      console.log("[v0] Error: Invalid URL format")
      return NextResponse.json({ error: "Invalid URL format" }, { status: 400 })
    }

    console.log("[v0] Creating Supabase client...")
    const supabase = createClient()

    // Check if resume section exists
    console.log("[v0] Checking if resume section exists...")
    const { data: existingData, error: selectError } = await supabase
      .from("portfolio_sections")
      .select("id")
      .eq("section_name", "resume")
      .maybeSingle()

    console.log("[v0] Existing data check result:", { existingData, selectError })

    if (selectError) {
      console.error("[v0] Error checking existing data:", selectError)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    if (existingData) {
      // Update existing record
      console.log("[v0] Updating existing resume record...")
      const { error } = await supabase
        .from("portfolio_sections")
        .update({ content: resume_url })
        .eq("section_name", "resume")

      if (error) {
        console.error("[v0] Error updating resume:", error)
        return NextResponse.json({ error: "Failed to update resume link" }, { status: 500 })
      }
      console.log("[v0] Resume updated successfully")
    } else {
      // Insert new record
      console.log("[v0] Inserting new resume record...")
      const { error } = await supabase.from("portfolio_sections").insert({
        section_name: "resume",
        content: resume_url,
        title: "Resume",
      })

      if (error) {
        console.error("[v0] Error inserting resume:", error)
        return NextResponse.json({ error: "Failed to save resume link" }, { status: 500 })
      }
      console.log("[v0] Resume inserted successfully")
    }

    console.log("[v0] Resume operation completed successfully")
    return NextResponse.json({ success: true, resume_url })
  } catch (error) {
    console.error("[v0] Error saving resume:", error)
    return NextResponse.json({ error: "Failed to save resume link" }, { status: 500 })
  }
}

export async function DELETE() {
  try {
    const supabase = createClient()

    const { error } = await supabase.from("portfolio_sections").delete().eq("section_name", "resume")

    if (error) {
      console.error("[v0] Error deleting resume:", error)
      return NextResponse.json({ error: "Failed to delete resume link" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting resume:", error)
    return NextResponse.json({ error: "Failed to delete resume link" }, { status: 500 })
  }
}

import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  console.log("[v0] GET /api/resume-link - Starting...")

  try {
    const cookieStore = cookies()
    const supabase = createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    })

    console.log("[v0] Fetching resume link from database...")
    const { data, error } = await supabase
      .from("resume_links")
      .select("url")
      .order("created_at", { ascending: false })
      .limit(1)
      .single()

    console.log("[v0] Resume link query result:", JSON.stringify({ data, error }))

    if (error && error.code !== "PGRST116") {
      console.log("[v0] Database error:", error)
      return NextResponse.json({ error: "Failed to fetch resume link" }, { status: 500 })
    }

    const resumeUrl = data?.url || ""
    console.log("[v0] Returning resume URL:", resumeUrl)

    return NextResponse.json({ url: resumeUrl })
  } catch (error) {
    console.log("[v0] Unexpected error in GET:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  console.log("[v0] POST /api/resume-link - Starting...")

  try {
    const body = await request.json()
    console.log("[v0] Request body:", JSON.stringify(body))

    const { url } = body

    if (!url || typeof url !== "string") {
      console.log("[v0] Invalid URL provided:", url)
      return NextResponse.json({ error: "Valid URL is required" }, { status: 400 })
    }

    console.log("[v0] Validating URL:", url)

    const cookieStore = cookies()
    const supabase = createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    })

    console.log("[v0] Upserting resume link to database...")

    // Delete all existing records and insert new one
    const { error: deleteError } = await supabase.from("resume_links").delete().neq("id", 0) // Delete all records

    if (deleteError) {
      console.log("[v0] Delete error:", deleteError)
    }

    const { data, error } = await supabase.from("resume_links").insert({ url }).select().single()

    console.log("[v0] Insert result:", JSON.stringify({ data, error }))

    if (error) {
      console.log("[v0] Database error during insert:", error)
      return NextResponse.json({ error: "Failed to save resume link" }, { status: 500 })
    }

    console.log("[v0] Resume link saved successfully")
    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.log("[v0] Unexpected error in POST:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

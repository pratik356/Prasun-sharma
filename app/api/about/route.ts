import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    console.log("[v0] About GET request received")

    const cookieStore = cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value
          },
        },
      },
    )

    const { data, error } = await supabase
      .from("portfolio_sections")
      .select("content")
      .eq("section_name", "about")
      .maybeSingle()

    console.log("[v0] About query result:", JSON.stringify({ data, error }))

    if (error) {
      console.log("[v0] Error fetching about:", error.message)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    console.log("[v0] About content:", data?.content || null)
    return NextResponse.json({ content: data?.content || null })
  } catch (error) {
    console.log("[v0] Unexpected error in about GET:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] About POST request received")

    const aboutData = await request.json()
    console.log("[v0] About data received:", aboutData)

    const cookieStore = cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value
          },
        },
      },
    )

    // Check if about record exists
    const { data: existingData, error: selectError } = await supabase
      .from("portfolio_sections")
      .select("id")
      .eq("section_name", "about")
      .maybeSingle()

    console.log("[v0] Existing about data:", JSON.stringify({ existingData, selectError }))

    if (selectError) {
      console.log("[v0] Error checking existing about:", selectError.message)
      return NextResponse.json({ error: selectError.message }, { status: 500 })
    }

    const aboutContent = JSON.stringify(aboutData)

    if (existingData) {
      // Update existing record
      console.log("[v0] Updating existing about record")
      const { error: updateError } = await supabase
        .from("portfolio_sections")
        .update({
          content: aboutContent,
          updated_at: new Date().toISOString(),
        })
        .eq("id", existingData.id)

      if (updateError) {
        console.log("[v0] Error updating about:", updateError.message)
        return NextResponse.json({ error: updateError.message }, { status: 500 })
      }

      console.log("[v0] About updated successfully")
    } else {
      // Insert new record
      console.log("[v0] Inserting new about record")
      const { error: insertError } = await supabase.from("portfolio_sections").insert({
        section_name: "about",
        title: "About Me",
        content: aboutContent,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })

      if (insertError) {
        console.log("[v0] Error inserting about:", insertError.message)
        return NextResponse.json({ error: insertError.message }, { status: 500 })
      }

      console.log("[v0] About inserted successfully")
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.log("[v0] Unexpected error in about POST:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

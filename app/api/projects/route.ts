import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  console.log("[v0] Projects API called")
  const supabase = createClient()

  try {
    console.log("[v0] Querying projects table...")
    const { data, error } = await supabase.from("projects").select("*").order("display_order", { ascending: true })

    if (error) {
      console.error("[v0] Projects database error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    console.log("[v0] Projects data from DB:", data)
    console.log("[v0] Projects API response status: 200")
    return NextResponse.json(data || [])
  } catch (error) {
    console.error("[v0] Projects API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

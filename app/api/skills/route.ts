import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  console.log("[v0] Skills API called")
  const supabase = createClient()

  try {
    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .order("category, display_order", { ascending: true })

    if (error) {
      console.error("[v0] Error fetching skills from DB:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    console.log("[v0] Skills data from DB:", data)
    return NextResponse.json(data || [])
  } catch (error) {
    console.error("[v0] Error in skills API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

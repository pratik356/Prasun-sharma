import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    console.log("[v0] Experience API called")
    const supabase = createClient()

    const { data, error } = await supabase.from("experience").select("*").order("display_order", { ascending: true })

    if (error) {
      console.error("[v0] Error fetching experience from DB:", error)
      return NextResponse.json({ error: "Failed to fetch experience" }, { status: 500 })
    }

    console.log("[v0] Experience data from DB:", data)
    return NextResponse.json(data || [])
  } catch (error) {
    console.error("[v0] Error in experience API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

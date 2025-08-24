import { NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    console.log("[v0] Fetching contact messages...")
    const supabase = createServerClient()

    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("[v0] Error fetching messages:", error)
      return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 })
    }

    console.log("[v0] Found", data?.length || 0, "messages")
    return NextResponse.json(data || [])
  } catch (error) {
    console.error("[v0] Error in messages API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, is_read } = await request.json()
    console.log("[v0] Updating message read status:", id, is_read)

    const supabase = createServerClient()

    const { error } = await supabase.from("contact_messages").update({ is_read }).eq("id", id)

    if (error) {
      console.error("[v0] Error updating message:", error)
      return NextResponse.json({ error: "Failed to update message" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error updating message:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

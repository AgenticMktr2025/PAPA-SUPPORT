import { NextResponse } from "next/server";
import { createServerClient } from "../../../../lib/supabase";

export async function GET() {
  const supabase = createServerClient();

  // In production, resolve family_id from the authenticated user's session.
  // For MVP this is a placeholder that returns members for the first family.
  const { data, error } = await supabase
    .from("family_members")
    .select("*")
    .order("role");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

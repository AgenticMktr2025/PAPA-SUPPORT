import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "../../../lib/supabase";

export async function GET(req: NextRequest) {
  const supabase = createServerClient();
  const childFocused = req.nextUrl.searchParams.get("childFocused") === "true";

  let query = supabase
    .from("cards")
    .select("*")
    .order("suit")
    .order("card_name");

  if (childFocused) {
    query = query.eq("is_child_focused", true);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

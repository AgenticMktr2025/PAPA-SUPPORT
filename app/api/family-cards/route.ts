import { NextResponse } from "next/server";
import { createServerClient } from "../../../lib/supabase";

export async function GET() {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("family_cards")
    .select(`
      *,
      card:cards(*),
      owner:family_members!family_cards_owner_id_fkey(id, name, role),
      backup_owner:family_members!family_cards_backup_owner_id_fkey(id, name, role)
    `)
    .order("created_at");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

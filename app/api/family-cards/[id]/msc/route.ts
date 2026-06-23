import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "../../../../../lib/supabase";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerClient();
  const { msc } = await req.json();

  const { data, error } = await supabase
    .from("family_cards")
    .update({ msc })
    .eq("id", params.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

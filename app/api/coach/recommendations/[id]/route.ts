import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "../../../../../lib/supabase";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerClient();
  const { status } = await req.json();

  const { data, error } = await supabase
    .from("ai_recommendations")
    .update({ status })
    .eq("id", params.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "../../../../lib/supabase";
import { nextReviewDate } from "../../../../lib/cardUtils";

export async function POST(req: NextRequest) {
  const supabase = createServerClient();
  const { familyId, cardId, ownerId, backupOwnerId } = await req.json();

  // Check if a family_card record already exists
  const { data: existing } = await supabase
    .from("family_cards")
    .select("id")
    .eq("family_id", familyId)
    .eq("card_id", cardId)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("family_cards")
      .update({
        owner_id: ownerId ?? null,
        backup_owner_id: backupOwnerId ?? null,
        status: "active",
      })
      .eq("id", existing.id);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ id: existing.id });
  }

  const { data, error } = await supabase
    .from("family_cards")
    .insert({
      family_id: familyId,
      card_id: cardId,
      owner_id: ownerId ?? null,
      backup_owner_id: backupOwnerId ?? null,
      status: "active",
      review_frequency: "weekly",
      next_review_date: nextReviewDate("weekly"),
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}

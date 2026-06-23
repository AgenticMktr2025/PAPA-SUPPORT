import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "../../../../lib/supabase";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerClient();
  const body = await req.json();

  // Map camelCase keys from the client to snake_case for Supabase
  const updates: Record<string, unknown> = {};
  if ("ownerId" in body) updates["owner_id"] = body.ownerId;
  if ("backupOwnerId" in body) updates["backup_owner_id"] = body.backupOwnerId;
  if ("status" in body) updates["status"] = body.status;
  if ("conceptionOwned" in body) updates["conception_owned"] = body.conceptionOwned;
  if ("planningOwned" in body) updates["planning_owned"] = body.planningOwned;
  if ("executionOwned" in body) updates["execution_owned"] = body.executionOwned;
  if ("reviewFrequency" in body) updates["review_frequency"] = body.reviewFrequency;
  if ("nextReviewDate" in body) updates["next_review_date"] = body.nextReviewDate;

  const { data, error } = await supabase
    .from("family_cards")
    .update(updates)
    .eq("id", params.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

import { NextRequest, NextResponse } from "next/server";
import { updateFamilyCard } from "../../../../lib/store";
import type { FamilyCard } from "../../../../types/family";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await req.json();

  const updates: Partial<FamilyCard> = {};
  if ("ownerId" in body) updates.ownerId = body.ownerId;
  if ("backupOwnerId" in body) updates.backupOwnerId = body.backupOwnerId;
  if ("status" in body) updates.status = body.status;
  if ("conceptionOwned" in body) updates.conceptionOwned = body.conceptionOwned;
  if ("planningOwned" in body) updates.planningOwned = body.planningOwned;
  if ("executionOwned" in body) updates.executionOwned = body.executionOwned;
  if ("reviewFrequency" in body) updates.reviewFrequency = body.reviewFrequency;
  if ("nextReviewDate" in body) updates.nextReviewDate = body.nextReviewDate;

  try {
    const updated = updateFamilyCard(params.id, updates);
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 404 });
  }
}

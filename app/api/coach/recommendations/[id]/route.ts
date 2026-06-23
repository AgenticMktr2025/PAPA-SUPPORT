import { NextRequest, NextResponse } from "next/server";
import { updateRecommendationStatus } from "../../../../../lib/store";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { status } = await req.json();
  try {
    const updated = updateRecommendationStatus(params.id, status);
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 404 });
  }
}

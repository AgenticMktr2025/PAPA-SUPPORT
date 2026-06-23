import { NextRequest, NextResponse } from "next/server";
import { assignCard } from "../../../../lib/store";

export async function POST(req: NextRequest) {
  const { cardId, ownerId, backupOwnerId } = await req.json();
  const fc = assignCard({ cardId, ownerId, backupOwnerId });
  return NextResponse.json(fc, { status: 201 });
}

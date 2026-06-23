import { NextRequest, NextResponse } from "next/server";
import { getFamily, createFamily } from "../../../lib/store";
import type { FamilySetupInput } from "../../../types/family";

export async function GET() {
  return NextResponse.json(getFamily());
}

export async function POST(req: NextRequest) {
  const body: FamilySetupInput = await req.json();
  const family = createFamily(body);
  return NextResponse.json({ familyId: family.id }, { status: 201 });
}

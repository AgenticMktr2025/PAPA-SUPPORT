import { NextRequest, NextResponse } from "next/server";
import { getCheckIns, createCheckIn } from "../../../lib/store";

export async function GET() {
  return NextResponse.json(getCheckIns());
}

export async function POST(req: NextRequest) {
  const { weekStart, memberId, responses } = await req.json();
  const checkIn = createCheckIn({ weekStart, memberId, responses });
  return NextResponse.json({ checkInId: checkIn.id }, { status: 201 });
}

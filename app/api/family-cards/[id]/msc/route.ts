import { NextRequest, NextResponse } from "next/server";
import { updateMsc } from "../../../../../lib/store";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { msc } = await req.json();
  try {
    const updated = updateMsc(params.id, msc);
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 404 });
  }
}

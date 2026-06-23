import { NextResponse } from "next/server";
import { getChildren } from "../../../../lib/store";

export async function GET() {
  return NextResponse.json(getChildren());
}

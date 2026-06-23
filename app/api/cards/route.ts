import { NextRequest, NextResponse } from "next/server";
import { getCards } from "../../../lib/store";

export async function GET(req: NextRequest) {
  const childFocused = req.nextUrl.searchParams.get("childFocused") === "true";
  return NextResponse.json(getCards(childFocused || undefined));
}

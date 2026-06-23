import { NextResponse } from "next/server";
import { getFamilyCards } from "../../../lib/store";

export async function GET() {
  return NextResponse.json(getFamilyCards());
}

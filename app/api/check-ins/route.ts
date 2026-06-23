import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "../../../lib/supabase";
import { CHECK_IN_QUESTIONS } from "../../../types/checkins";

export async function GET(req: NextRequest) {
  const supabase = createServerClient();
  const familyId = req.nextUrl.searchParams.get("familyId");

  const query = supabase
    .from("check_ins")
    .select("*, responses:check_in_responses(*)")
    .order("week_start", { ascending: false })
    .limit(12);

  if (familyId) query.eq("family_id", familyId);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const supabase = createServerClient();
  const { familyId, weekStart, memberId, responses } = await req.json();

  // Upsert check-in record
  const { data: checkIn, error: ciErr } = await supabase
    .from("check_ins")
    .upsert(
      {
        family_id: familyId,
        week_start: weekStart,
        overall_stress_score: responses["stress_score"] ?? null,
        fairness_score: responses["fairness_score"] ?? null,
        relationship_score: responses["relationship_score"] ?? null,
      },
      { onConflict: "family_id,week_start" }
    )
    .select()
    .single();

  if (ciErr || !checkIn) {
    return NextResponse.json({ error: ciErr?.message }, { status: 500 });
  }

  // Insert per-question responses
  const responseRows = CHECK_IN_QUESTIONS.map(({ key, prompt }) => ({
    check_in_id: checkIn.id,
    member_id: memberId,
    question: prompt,
    response:
      typeof responses[key] === "string" ? responses[key] : null,
    score:
      typeof responses[key] === "number" ? responses[key] : null,
  }));

  const { error: respErr } = await supabase
    .from("check_in_responses")
    .insert(responseRows);

  if (respErr) return NextResponse.json({ error: respErr.message }, { status: 500 });

  return NextResponse.json({ checkInId: checkIn.id }, { status: 201 });
}

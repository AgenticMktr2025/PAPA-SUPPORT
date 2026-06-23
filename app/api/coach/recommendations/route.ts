import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "../../../../lib/supabase";
import {
  generateCoachRecommendations,
  parseFamilySummary,
  parseOwnershipDistribution,
  parseCheckInSummary,
} from "../../../../lib/aiCoach";
import {
  calculateOwnershipDistribution,
  calculateMentalLoadRisk,
} from "../../../../lib/scoring";

export async function GET(req: NextRequest) {
  const supabase = createServerClient();
  const familyId = req.nextUrl.searchParams.get("familyId");

  let query = supabase
    .from("ai_recommendations")
    .select(`*, related_card:cards(card_name, suit)`)
    .order("created_at", { ascending: false })
    .limit(20);

  if (familyId) query = query.eq("family_id", familyId);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const supabase = createServerClient();
  const { familyId } = await req.json();
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY not configured" },
      { status: 500 }
    );
  }

  // Gather family data
  const [
    { data: family },
    { data: members },
    { data: children },
    { data: familyCards },
    { data: recentCheckIns },
  ] = await Promise.all([
    supabase.from("families").select("*").eq("id", familyId).single(),
    supabase.from("family_members").select("*").eq("family_id", familyId),
    supabase.from("children").select("*").eq("family_id", familyId),
    supabase
      .from("family_cards")
      .select("*, card:cards(*)")
      .eq("family_id", familyId)
      .eq("status", "active"),
    supabase
      .from("check_ins")
      .select("*, responses:check_in_responses(*)")
      .eq("family_id", familyId)
      .order("week_start", { ascending: false })
      .limit(2),
  ]);

  if (!family || !members || !familyCards) {
    return NextResponse.json({ error: "Family data not found" }, { status: 404 });
  }

  const partner1 = members.find((m) => m.role === "partner_1");
  const partner2 = members.find((m) => m.role === "partner_2");
  const memberNames = Object.fromEntries(members.map((m) => [m.id, m.name]));

  const distribution = calculateOwnershipDistribution(familyCards as never);
  const mentalLoadRisk = calculateMentalLoadRisk(familyCards as never);

  // Build suit breakdown per member
  const suitBreakdown: Record<string, Record<string, number>> = {};
  for (const fc of familyCards) {
    if (!fc.owner_id) continue;
    const suit = (fc as never as { card: { suit: string } }).card?.suit ?? "Unknown";
    suitBreakdown[fc.owner_id] ??= {};
    suitBreakdown[fc.owner_id][suit] = (suitBreakdown[fc.owner_id][suit] ?? 0) + 1;
  }

  const unresolvedCards = familyCards
    .filter((fc) => !fc.owner_id || !fc.msc || !fc.conception_owned || !fc.planning_owned || !fc.execution_owned)
    .map((fc) => (fc as never as { card: { card_name: string } }).card?.card_name ?? fc.card_id)
    .slice(0, 10)
    .join(", ");

  const latestCheckIn = recentCheckIns?.[0];
  const p1Responses: Record<string, string> = {};
  const p2Responses: Record<string, string> = {};

  for (const resp of latestCheckIn?.responses ?? []) {
    const name = memberNames[resp.member_id] ?? resp.member_id;
    if (resp.member_id === partner1?.id) {
      p1Responses[resp.question] = resp.response ?? "";
    } else {
      p2Responses[resp.question] = resp.response ?? "";
    }
  }

  const coachInput = {
    familySummary: parseFamilySummary({
      familyName: family.name,
      partner1Name: partner1?.name ?? "Partner 1",
      partner2Name: partner2?.name ?? "Partner 2",
      childCount: children?.length ?? 0,
      activeCardCount: familyCards.length,
      partner1CardCount: distribution[partner1?.id ?? ""] ?? 0,
      partner2CardCount: distribution[partner2?.id ?? ""] ?? 0,
      mentalLoadRisk,
    }),
    ownershipDistribution: parseOwnershipDistribution({
      distribution,
      memberNames,
      suitBreakdown,
    }),
    checkInSummary: latestCheckIn
      ? parseCheckInSummary({
          weekStart: latestCheckIn.week_start,
          fairnessScore: latestCheckIn.fairness_score ?? undefined,
          stressScore: latestCheckIn.overall_stress_score ?? undefined,
          relationshipScore: latestCheckIn.relationship_score ?? undefined,
          partner1Responses: p1Responses,
          partner2Responses: p2Responses,
          partner1Name: partner1?.name ?? "Partner 1",
          partner2Name: partner2?.name ?? "Partner 2",
        })
      : "No check-in data available yet.",
    unresolvedCards: unresolvedCards || "None",
  };

  const coachResponse = await generateCoachRecommendations(coachInput, apiKey);

  // Persist recommendations
  const recs = [
    {
      family_id: familyId,
      recommendation_type: "rebalance" as const,
      title: "Coach diagnosis",
      body: coachResponse.diagnosis,
      status: "new" as const,
    },
    ...coachResponse.recommendations.map((r, i) => ({
      family_id: familyId,
      recommendation_type: "routine_improvement" as const,
      title: `Recommendation ${i + 1}`,
      body: r,
      status: "new" as const,
    })),
    {
      family_id: familyId,
      recommendation_type: "recurring_stress" as const,
      title: "Conversation starter",
      body: coachResponse.coupleConversationPrompt,
      status: "new" as const,
    },
    ...coachResponse.contentSuggestions.map((s) => ({
      family_id: familyId,
      recommendation_type: "content_suggestion" as const,
      title: s.title,
      body: s.description,
      status: "new" as const,
    })),
  ];

  const { error: insertErr } = await supabase
    .from("ai_recommendations")
    .insert(recs);

  if (insertErr) {
    return NextResponse.json({ error: insertErr.message }, { status: 500 });
  }

  return NextResponse.json({ generated: recs.length }, { status: 201 });
}

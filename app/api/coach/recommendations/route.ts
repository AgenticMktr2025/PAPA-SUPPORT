import { NextRequest, NextResponse } from "next/server";
import {
  getRecommendations,
  addRecommendations,
  getFamilyCards,
  getMembers,
  getCheckIns,
  getFamily,
  getChildren,
} from "../../../../lib/store";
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

export async function GET() {
  return NextResponse.json(getRecommendations());
}

export async function POST(_req: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;

  const family = getFamily();
  const members = getMembers();
  const children = getChildren();
  const familyCards = getFamilyCards();
  const checkIns = getCheckIns();

  const partner1 = members.find((m) => m.role === "partner_1");
  const partner2 = members.find((m) => m.role === "partner_2");
  const memberNames = Object.fromEntries(members.map((m) => [m.id, m.name]));

  const distribution = calculateOwnershipDistribution(familyCards);
  const mentalLoadRisk = calculateMentalLoadRisk(familyCards);

  const suitBreakdown: Record<string, Record<string, number>> = {};
  for (const fc of familyCards) {
    if (!fc.ownerId) continue;
    const suit = fc.card?.suit ?? "Unknown";
    suitBreakdown[fc.ownerId] ??= {};
    suitBreakdown[fc.ownerId][suit] = (suitBreakdown[fc.ownerId][suit] ?? 0) + 1;
  }

  const unresolvedCards = familyCards
    .filter((fc) => !fc.ownerId || !fc.msc || !fc.conceptionOwned || !fc.planningOwned || !fc.executionOwned)
    .map((fc) => fc.card?.cardName ?? fc.cardId)
    .slice(0, 10)
    .join(", ");

  const latestCheckIn = checkIns[0];
  const p1Responses: Record<string, string> = {};
  const p2Responses: Record<string, string> = {};
  for (const resp of latestCheckIn?.responses ?? []) {
    if (resp.memberId === partner1?.id) p1Responses[resp.question] = resp.response ?? "";
    else p2Responses[resp.question] = resp.response ?? "";
  }

  const coachInput = {
    familySummary: parseFamilySummary({
      familyName: family.name,
      partner1Name: partner1?.name ?? "Partner 1",
      partner2Name: partner2?.name ?? "Partner 2",
      childCount: children.length,
      activeCardCount: familyCards.filter((c) => c.status === "active").length,
      partner1CardCount: distribution[partner1?.id ?? ""] ?? 0,
      partner2CardCount: distribution[partner2?.id ?? ""] ?? 0,
      mentalLoadRisk,
    }),
    ownershipDistribution: parseOwnershipDistribution({ distribution, memberNames, suitBreakdown }),
    checkInSummary: latestCheckIn
      ? parseCheckInSummary({
          weekStart: latestCheckIn.weekStart,
          fairnessScore: latestCheckIn.fairnessScore ?? undefined,
          stressScore: latestCheckIn.overallStressScore ?? undefined,
          relationshipScore: latestCheckIn.relationshipScore ?? undefined,
          partner1Responses: p1Responses,
          partner2Responses: p2Responses,
          partner1Name: partner1?.name ?? "Partner 1",
          partner2Name: partner2?.name ?? "Partner 2",
        })
      : "No check-in data available yet.",
    unresolvedCards: unresolvedCards || "None",
  };

  // If no API key is configured, add a placeholder recommendation set
  if (!apiKey) {
    addRecommendations([
      {
        familyId: family.id,
        recommendationType: "rebalance",
        title: "AI coach not yet connected",
        body: "Add OPENAI_API_KEY to your .env.local to enable live coaching recommendations. The store and prompt builder are fully wired — only the API key is missing.",
        status: "new",
      },
    ]);
    return NextResponse.json({ generated: 1 }, { status: 201 });
  }

  const coachResponse = await generateCoachRecommendations(coachInput, apiKey);

  addRecommendations([
    { familyId: family.id, recommendationType: "rebalance", title: "Coach diagnosis", body: coachResponse.diagnosis, status: "new" },
    ...coachResponse.recommendations.map((r, i) => ({
      familyId: family.id,
      recommendationType: "routine_improvement" as const,
      title: `Recommendation ${i + 1}`,
      body: r,
      status: "new" as const,
    })),
    { familyId: family.id, recommendationType: "recurring_stress", title: "Conversation starter", body: coachResponse.coupleConversationPrompt, status: "new" },
    ...coachResponse.contentSuggestions.map((s) => ({
      familyId: family.id,
      recommendationType: "content_suggestion" as const,
      title: s.title,
      body: s.description,
      status: "new" as const,
    })),
  ]);

  return NextResponse.json({ generated: 3 + coachResponse.recommendations.length + coachResponse.contentSuggestions.length }, { status: 201 });
}

import { createServerFn } from "@tanstack/react-start";
import * as store from "./store";
import { generateCoachRecommendations, parseFamilySummary, parseOwnershipDistribution, parseCheckInSummary } from "./aiCoach";
import { calculateMentalLoadRisk, calculateOwnershipDistribution } from "./scoring";
import { getIncompleteCpeCards } from "./cardUtils";
import type { FamilySetupInput, FamilyCard } from "@/types/family";
import type { AIRecommendation } from "@/types/recommendations";
import type { CheckInQuestionKey } from "@/types/checkins";

// ─── Cards ────────────────────────────────────────────────────────────────────

export const getCards = createServerFn({ method: "GET" })
  .validator((d: { childFocused?: boolean }) => d)
  .handler(({ data }) => store.getCards(data?.childFocused));

// ─── Family ──────────────────────────────────────────────────────────────────

export const getFamily = createServerFn({ method: "GET" })
  .handler(() => store.getFamily());

export const setupFamily = createServerFn({ method: "POST" })
  .validator((d: FamilySetupInput) => d)
  .handler(({ data }) => store.createFamily(data));

export const getMembers = createServerFn({ method: "GET" })
  .handler(() => store.getMembers());

export const getChildren = createServerFn({ method: "GET" })
  .handler(() => store.getChildren());

// ─── Family cards ─────────────────────────────────────────────────────────────

export const getFamilyCards = createServerFn({ method: "GET" })
  .handler(() => store.getFamilyCards());

export const assignCard = createServerFn({ method: "POST" })
  .validator((d: { cardId: string; ownerId?: string; backupOwnerId?: string }) => d)
  .handler(({ data }) => store.assignCard(data));

export const updateFamilyCard = createServerFn({ method: "POST" })
  .validator((d: { id: string; updates: Partial<FamilyCard> }) => d)
  .handler(({ data }) => store.updateFamilyCard(data.id, data.updates));

export const updateMsc = createServerFn({ method: "POST" })
  .validator((d: { id: string; msc: string }) => d)
  .handler(({ data }) => store.updateMsc(data.id, data.msc));

// ─── Check-ins ────────────────────────────────────────────────────────────────

export const getCheckIns = createServerFn({ method: "GET" })
  .handler(() => store.getCheckIns());

export const createCheckIn = createServerFn({ method: "POST" })
  .validator((d: { weekStart: string; memberId: string; responses: Record<CheckInQuestionKey, string | number> }) => d)
  .handler(({ data }) => store.createCheckIn(data));

// ─── Recommendations ─────────────────────────────────────────────────────────

export const getRecommendations = createServerFn({ method: "GET" })
  .handler(() => store.getRecommendations());

export const updateRecommendationStatus = createServerFn({ method: "POST" })
  .validator((d: { id: string; status: AIRecommendation["status"] }) => d)
  .handler(({ data }) => store.updateRecommendationStatus(data.id, data.status));

export const generateRecommendations = createServerFn({ method: "POST" })
  .handler(async () => {
    const family = store.getFamily();
    const members = store.getMembers();
    const children = store.getChildren();
    const familyCards = store.getFamilyCards();
    const checkIns = store.getCheckIns();

    const partner1 = members.find((m) => m.role === "partner_1");
    const partner2 = members.find((m) => m.role === "partner_2");

    const activeCards = familyCards.filter((c) => c.status === "active");
    const dist = calculateOwnershipDistribution(activeCards);
    const mentalLoadRisk = calculateMentalLoadRisk(activeCards);
    const incompleteCards = getIncompleteCpeCards(activeCards);

    const memberNames: Record<string, string> = {};
    for (const m of members) memberNames[m.id] = m.name;

    const suitBreakdown: Record<string, Record<string, number>> = {};
    for (const fc of activeCards) {
      if (!fc.ownerId || !fc.card) continue;
      suitBreakdown[fc.ownerId] ??= {};
      suitBreakdown[fc.ownerId][fc.card.suit] = (suitBreakdown[fc.ownerId][fc.card.suit] || 0) + 1;
    }

    const latestCheckIn = checkIns[0];

    const familySummary = parseFamilySummary({
      familyName: family.name,
      partner1Name: partner1?.name ?? "Partner 1",
      partner2Name: partner2?.name ?? "Partner 2",
      childCount: children.length,
      activeCardCount: activeCards.length,
      partner1CardCount: partner1 ? (dist[partner1.id] ?? 0) : 0,
      partner2CardCount: partner2 ? (dist[partner2.id] ?? 0) : 0,
      mentalLoadRisk,
    });

    const ownershipDistribution = parseOwnershipDistribution({ distribution: dist, memberNames, suitBreakdown });

    const partner1Responses: Record<string, string> = {};
    const partner2Responses: Record<string, string> = {};
    if (latestCheckIn?.responses) {
      for (const r of latestCheckIn.responses) {
        if (r.memberId === partner1?.id && r.response) partner1Responses[r.question] = r.response;
        if (r.memberId === partner2?.id && r.response) partner2Responses[r.question] = r.response;
      }
    }

    const checkInSummary = latestCheckIn
      ? parseCheckInSummary({
          weekStart: latestCheckIn.weekStart,
          fairnessScore: latestCheckIn.fairnessScore,
          stressScore: latestCheckIn.overallStressScore,
          relationshipScore: latestCheckIn.relationshipScore,
          partner1Responses,
          partner2Responses,
          partner1Name: partner1?.name ?? "Partner 1",
          partner2Name: partner2?.name ?? "Partner 2",
        })
      : "No check-in data available yet.";

    const unresolvedCards = incompleteCards
      .slice(0, 10)
      .map((fc) => `- ${fc.card?.cardName ?? fc.cardId}: missing ${[!fc.conceptionOwned && "conception", !fc.planningOwned && "planning", !fc.executionOwned && "execution"].filter(Boolean).join(", ")}`)
      .join("\n") || "None";

    const apiKey = process.env["OPENAI_API_KEY"];

    if (apiKey) {
      const coachResponse = await generateCoachRecommendations(
        { familySummary, ownershipDistribution, checkInSummary, unresolvedCards },
        apiKey
      );

      store.addRecommendations([
        {
          familyId: family.id,
          type: "balance",
          title: "AI Coach Diagnosis",
          description: coachResponse.diagnosis,
          cardIds: [],
          memberIds: members.map((m) => m.id),
          status: "active",
          priority: 1,
          coupleConversationPrompt: coachResponse.coupleConversationPrompt,
        },
        ...coachResponse.recommendations.map((rec, i) => ({
          familyId: family.id,
          type: "action" as const,
          title: `Recommendation ${i + 1}`,
          description: rec,
          cardIds: [],
          memberIds: members.map((m) => m.id),
          status: "active" as const,
          priority: i + 2,
        })),
      ]);
    } else {
      store.addRecommendations([
        {
          familyId: family.id,
          type: "balance",
          title: "Demo recommendation",
          description: `Your family has ${activeCards.length} active cards with ${mentalLoadRisk}% mental load risk. Add an OpenAI API key to get personalised coaching.`,
          cardIds: [],
          memberIds: members.map((m) => m.id),
          status: "active",
          priority: 1,
        },
      ]);
    }

    return store.getRecommendations();
  });

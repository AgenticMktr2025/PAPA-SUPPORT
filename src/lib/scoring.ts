import type { FamilyCard } from "@/types/family";

export function calculateCpeScore(card: FamilyCard): number {
  const values = [card.conceptionOwned, card.planningOwned, card.executionOwned];
  return Math.round((values.filter(Boolean).length / 3) * 100);
}

export function calculateOwnershipDistribution(cards: FamilyCard[]): Record<string, number> {
  const byOwner: Record<string, number> = {};
  for (const card of cards.filter((c) => c.status === "active")) {
    if (!card.ownerId) continue;
    byOwner[card.ownerId] = (byOwner[card.ownerId] || 0) + 1;
  }
  return byOwner;
}

export function calculateMentalLoadRisk(cards: FamilyCard[]): number {
  if (cards.length === 0) return 0;
  const incomplete = cards.filter(
    (c) => c.status === "active" && (!c.conceptionOwned || !c.planningOwned || !c.executionOwned)
  );
  return Math.round((incomplete.length / cards.length) * 100);
}

export function calculateUnownedRisk(cards: FamilyCard[]): number {
  const active = cards.filter((c) => c.status === "active");
  if (active.length === 0) return 0;
  return Math.round((active.filter((c) => !c.ownerId).length / active.length) * 100);
}

export function calculateMscCompletionRate(cards: FamilyCard[]): number {
  const active = cards.filter((c) => c.status === "active");
  if (active.length === 0) return 0;
  return Math.round((active.filter((c) => c.msc && c.msc.trim().length > 0).length / active.length) * 100);
}

export interface LoadScores {
  householdLoadScore: number;
  parentingLoadScore: number;
  mentalLoadRisk: number;
  relationshipScore: number;
  personalSpaceScore: number;
}

export function calculateLoadScores(
  cards: FamilyCard[],
  memberId: string,
  totalMemberCount: number
): LoadScores {
  const active = cards.filter((c) => c.status === "active");
  const memberCards = active.filter((c) => c.ownerId === memberId);
  const childCards = memberCards.filter((c) => c.card?.isChildFocused);
  const magicCards = memberCards.filter((c) => c.card?.suit === "Magic");
  const unicornCards = memberCards.filter((c) => c.card?.suit === "Unicorn Space");

  const expectedShare = totalMemberCount > 0 ? 1 / totalMemberCount : 0.5;
  const actualShare = active.length > 0 ? memberCards.length / active.length : 0;
  const householdLoadScore = Math.round(Math.min(100, (actualShare / expectedShare) * 100));

  const parentingLoadScore =
    childCards.length > 0
      ? Math.round(
          (childCards.filter((c) => c.conceptionOwned && c.planningOwned && c.executionOwned)
            .length / childCards.length) * 100
        )
      : 0;

  return {
    householdLoadScore,
    parentingLoadScore,
    mentalLoadRisk: calculateMentalLoadRisk(memberCards),
    relationshipScore:
      magicCards.length > 0
        ? Math.round((magicCards.filter((c) => c.status === "active").length / magicCards.length) * 100)
        : 0,
    personalSpaceScore: unicornCards.length > 0 ? 100 : 0,
  };
}

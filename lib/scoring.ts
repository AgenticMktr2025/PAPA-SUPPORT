import type { FamilyCard } from "../types/family";

export function calculateCpeScore(card: FamilyCard): number {
  const values = [card.conceptionOwned, card.planningOwned, card.executionOwned];
  const completed = values.filter(Boolean).length;
  return Math.round((completed / 3) * 100);
}

export function calculateOwnershipDistribution(
  cards: FamilyCard[]
): Record<string, number> {
  const activeCards = cards.filter((c) => c.status === "active");
  const byOwner: Record<string, number> = {};
  for (const card of activeCards) {
    if (!card.ownerId) continue;
    byOwner[card.ownerId] = (byOwner[card.ownerId] || 0) + 1;
  }
  return byOwner;
}

export function calculateMentalLoadRisk(cards: FamilyCard[]): number {
  if (cards.length === 0) return 0;
  const incomplete = cards.filter(
    (c) =>
      c.status === "active" &&
      (!c.conceptionOwned || !c.planningOwned || !c.executionOwned)
  );
  return Math.round((incomplete.length / cards.length) * 100);
}

export function calculateUnownedRisk(cards: FamilyCard[]): number {
  const active = cards.filter((c) => c.status === "active");
  if (active.length === 0) return 0;
  const unowned = active.filter((c) => !c.ownerId);
  return Math.round((unowned.length / active.length) * 100);
}

export function calculateMscCompletionRate(cards: FamilyCard[]): number {
  const active = cards.filter((c) => c.status === "active");
  if (active.length === 0) return 0;
  const withMsc = active.filter((c) => c.msc && c.msc.trim().length > 0);
  return Math.round((withMsc.length / active.length) * 100);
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
  const unicornCards = memberCards.filter(
    (c) => c.card?.suit === "Unicorn Space"
  );

  const expectedShare = totalMemberCount > 0 ? 1 / totalMemberCount : 0.5;
  const actualShare =
    active.length > 0 ? memberCards.length / active.length : 0;

  const householdLoadScore = Math.round(
    Math.min(100, (actualShare / expectedShare) * 100)
  );

  const parentingLoadScore =
    childCards.length > 0
      ? Math.round(
          (childCards.filter(
            (c) => c.conceptionOwned && c.planningOwned && c.executionOwned
          ).length /
            childCards.length) *
            100
        )
      : 0;

  const mentalLoadRisk = calculateMentalLoadRisk(memberCards);

  const relationshipScore =
    magicCards.length > 0
      ? Math.round(
          (magicCards.filter((c) => c.status === "active").length /
            magicCards.length) *
            100
        )
      : 0;

  const personalSpaceScore = unicornCards.length > 0 ? 100 : 0;

  return {
    householdLoadScore,
    parentingLoadScore,
    mentalLoadRisk,
    relationshipScore,
    personalSpaceScore,
  };
}

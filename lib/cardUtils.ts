import type { FairPlayCard, FamilyCard, Suit } from "../types/family";
import { calculateCpeScore } from "./scoring";

export const SUIT_ORDER: Suit[] = [
  "Home",
  "Out",
  "Caregiving",
  "Magic",
  "Wild",
  "Unicorn Space",
];

export const SUIT_COLOURS: Record<Suit, string> = {
  Home: "#4A7C59",
  Out: "#2B6CB0",
  Caregiving: "#E07B39",
  Magic: "#7C3D8F",
  Wild: "#C53030",
  "Unicorn Space": "#D4A017",
};

export const SUIT_DESCRIPTIONS: Record<Suit, string> = {
  Home: "Day-to-day household operations",
  Out: "External admin, finance, and logistics",
  Caregiving: "Child care, health, education, and development",
  Magic: "Relationship rituals, celebration, and connection",
  Wild: "Major life events and unexpected challenges",
  "Unicorn Space": "Protected personal time and identity",
};

export function groupCardsBySuit(
  cards: FairPlayCard[]
): Record<Suit, FairPlayCard[]> {
  const grouped = {} as Record<Suit, FairPlayCard[]>;
  for (const suit of SUIT_ORDER) {
    grouped[suit] = [];
  }
  for (const card of cards) {
    grouped[card.suit]?.push(card);
  }
  return grouped;
}

export function filterChildFocused(cards: FairPlayCard[]): FairPlayCard[] {
  return cards.filter((c) => c.isChildFocused);
}

export function getCardsNeedingReview(familyCards: FamilyCard[]): FamilyCard[] {
  const today = new Date();
  return familyCards.filter((fc) => {
    if (fc.status !== "active") return false;
    if (!fc.nextReviewDate) return true;
    return new Date(fc.nextReviewDate) <= today;
  });
}

export function getUnownedCards(familyCards: FamilyCard[]): FamilyCard[] {
  return familyCards.filter((fc) => fc.status === "active" && !fc.ownerId);
}

export function getIncompleteCpeCards(
  familyCards: FamilyCard[]
): FamilyCard[] {
  return familyCards.filter(
    (fc) =>
      fc.status === "active" &&
      (!fc.conceptionOwned || !fc.planningOwned || !fc.executionOwned)
  );
}

export function sortCardsByCompleteness(
  familyCards: FamilyCard[]
): FamilyCard[] {
  return [...familyCards].sort(
    (a, b) => calculateCpeScore(a) - calculateCpeScore(b)
  );
}

export function nextReviewDate(frequency: FamilyCard["reviewFrequency"]): string {
  const d = new Date();
  if (frequency === "weekly") d.setDate(d.getDate() + 7);
  else if (frequency === "monthly") d.setMonth(d.getMonth() + 1);
  else d.setMonth(d.getMonth() + 3);
  return d.toISOString().split("T")[0];
}

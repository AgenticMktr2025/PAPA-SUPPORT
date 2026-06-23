/**
 * In-memory store for the no-backend demo build.
 * All mutations are held in module-level state so they survive across
 * API route calls within a single Next.js dev-server session.
 *
 * When Lovable connects Supabase, replace each function body with the
 * equivalent Supabase query — the function signatures stay the same.
 */

import {
  ALL_CARDS,
  DEMO_FAMILY,
  DEMO_MEMBERS,
  DEMO_CHILDREN,
  DEMO_FAMILY_CARDS,
  DEMO_CHECK_INS,
  DEMO_RECOMMENDATIONS,
} from "./mockData";
import type {
  FairPlayCard,
  FamilyCard,
  FamilyMember,
  Family,
  Child,
  FamilySetupInput,
} from "../types/family";
import type { CheckIn } from "../types/checkins";
import type { AIRecommendation } from "../types/recommendations";
import { nextReviewDate } from "./cardUtils";

// ─── Mutable store ────────────────────────────────────────────────────────────

let family: Family = { ...DEMO_FAMILY };
let members: FamilyMember[] = [...DEMO_MEMBERS];
let children: Child[] = [...DEMO_CHILDREN];
let familyCards: FamilyCard[] = [...DEMO_FAMILY_CARDS];
let checkIns: CheckIn[] = [...DEMO_CHECK_INS];
let recommendations: AIRecommendation[] = [...DEMO_RECOMMENDATIONS];

function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// ─── Cards ───────────────────────────────────────────────────────────────────

export function getCards(childFocused?: boolean): FairPlayCard[] {
  return childFocused ? ALL_CARDS.filter((c) => c.isChildFocused) : ALL_CARDS;
}

// ─── Family ──────────────────────────────────────────────────────────────────

export function getFamily(): Family {
  return family;
}

export function createFamily(input: FamilySetupInput): Family {
  family = {
    id: uid(),
    name: input.familyName,
    createdAt: new Date().toISOString(),
  };

  members = [
    {
      id: uid(),
      familyId: family.id,
      name: input.partner1Name,
      email: input.partner1Email,
      role: "partner_1",
      workPattern: input.partner1WorkPattern,
      createdAt: new Date().toISOString(),
    },
    {
      id: uid(),
      familyId: family.id,
      name: input.partner2Name,
      email: input.partner2Email,
      role: "partner_2",
      workPattern: input.partner2WorkPattern,
      createdAt: new Date().toISOString(),
    },
  ];

  children = (input.children ?? []).map((c) => ({
    id: uid(),
    familyId: family.id,
    name: c.name,
    dateOfBirth: c.dateOfBirth,
    createdAt: new Date().toISOString(),
  }));

  familyCards = [];
  checkIns = [];
  recommendations = [];

  return family;
}

// ─── Members ─────────────────────────────────────────────────────────────────

export function getMembers(): FamilyMember[] {
  return members;
}

export function getChildren(): Child[] {
  return children;
}

// ─── Family cards ─────────────────────────────────────────────────────────────

export function getFamilyCards(): FamilyCard[] {
  return familyCards.map((fc) => ({
    ...fc,
    card: ALL_CARDS.find((c) => c.id === fc.cardId),
    owner: members.find((m) => m.id === fc.ownerId),
    backupOwner: members.find((m) => m.id === fc.backupOwnerId),
  }));
}

export function assignCard(params: {
  cardId: string;
  ownerId?: string;
  backupOwnerId?: string;
}): FamilyCard {
  const existing = familyCards.find((fc) => fc.cardId === params.cardId);
  if (existing) {
    return updateFamilyCard(existing.id, {
      ownerId: params.ownerId,
      backupOwnerId: params.backupOwnerId,
      status: "active",
    });
  }

  const card = ALL_CARDS.find((c) => c.id === params.cardId);
  const newFc: FamilyCard = {
    id: uid(),
    familyId: family.id,
    cardId: params.cardId,
    ownerId: params.ownerId,
    backupOwnerId: params.backupOwnerId,
    status: "active",
    msc: null,
    conceptionOwned: false,
    planningOwned: false,
    executionOwned: false,
    reviewFrequency: "weekly",
    nextReviewDate: nextReviewDate("weekly"),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    card,
    owner: members.find((m) => m.id === params.ownerId),
    backupOwner: members.find((m) => m.id === params.backupOwnerId),
  };

  familyCards.push(newFc);
  return newFc;
}

export function updateFamilyCard(
  id: string,
  updates: Partial<Omit<FamilyCard, "id" | "familyId" | "cardId" | "createdAt">>
): FamilyCard {
  const idx = familyCards.findIndex((fc) => fc.id === id);
  if (idx === -1) throw new Error(`FamilyCard ${id} not found`);

  familyCards[idx] = {
    ...familyCards[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
    card: ALL_CARDS.find((c) => c.id === familyCards[idx].cardId),
    owner: members.find((m) => m.id === (updates.ownerId ?? familyCards[idx].ownerId)),
    backupOwner: members.find((m) => m.id === (updates.backupOwnerId ?? familyCards[idx].backupOwnerId)),
  };

  return familyCards[idx];
}

export function updateMsc(id: string, msc: string): FamilyCard {
  return updateFamilyCard(id, { msc });
}

// ─── Check-ins ────────────────────────────────────────────────────────────────

export function getCheckIns(): CheckIn[] {
  return [...checkIns].sort(
    (a, b) => new Date(b.weekStart).getTime() - new Date(a.weekStart).getTime()
  );
}

export function createCheckIn(params: {
  weekStart: string;
  memberId: string;
  responses: Record<string, string | number>;
}): CheckIn {
  const existing = checkIns.find((ci) => ci.weekStart === params.weekStart);

  const stressScore = typeof params.responses["stress_score"] === "number"
    ? params.responses["stress_score"] as number : undefined;
  const fairnessScore = typeof params.responses["fairness_score"] === "number"
    ? params.responses["fairness_score"] as number : undefined;
  const relationshipScore = typeof params.responses["relationship_score"] === "number"
    ? params.responses["relationship_score"] as number : undefined;

  const responseRows = Object.entries(params.responses)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([key, value]) => ({
      id: uid(),
      checkInId: existing?.id ?? "",
      memberId: params.memberId,
      question: key,
      response: typeof value === "string" ? value : null,
      score: typeof value === "number" ? value : null,
      createdAt: new Date().toISOString(),
    }));

  if (existing) {
    existing.overallStressScore = stressScore ?? existing.overallStressScore;
    existing.fairnessScore = fairnessScore ?? existing.fairnessScore;
    existing.relationshipScore = relationshipScore ?? existing.relationshipScore;
    existing.completedAt = new Date().toISOString();
    existing.responses = [...(existing.responses ?? []), ...responseRows];
    return existing;
  }

  const checkIn: CheckIn = {
    id: uid(),
    familyId: family.id,
    weekStart: params.weekStart,
    completedAt: new Date().toISOString(),
    overallStressScore: stressScore,
    fairnessScore,
    relationshipScore,
    createdAt: new Date().toISOString(),
    responses: responseRows,
  };

  checkIns.push(checkIn);
  return checkIn;
}

// ─── Recommendations ─────────────────────────────────────────────────────────

export function getRecommendations(): AIRecommendation[] {
  return [...recommendations].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function updateRecommendationStatus(
  id: string,
  status: AIRecommendation["status"]
): AIRecommendation {
  const rec = recommendations.find((r) => r.id === id);
  if (!rec) throw new Error(`Recommendation ${id} not found`);
  rec.status = status;
  return rec;
}

export function addRecommendations(recs: Omit<AIRecommendation, "id" | "createdAt">[]): void {
  for (const rec of recs) {
    recommendations.push({
      ...rec,
      id: uid(),
      createdAt: new Date().toISOString(),
    });
  }
}

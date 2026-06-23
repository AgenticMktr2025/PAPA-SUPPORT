export type Suit =
  | "Home"
  | "Out"
  | "Caregiving"
  | "Magic"
  | "Wild"
  | "Unicorn Space";

export type Cluster =
  | "Daily home"
  | "External admin"
  | "Child care"
  | "Relationship rituals"
  | "Major life events"
  | "Personal space";

export type FamilyCardStatus = "active" | "paused" | "needs_review";

export type ReviewFrequency = "weekly" | "monthly" | "quarterly";

export type WorkPattern = "full-time" | "part-time" | "freelance" | "not-working" | "on-leave";

export interface FairPlayCard {
  id: string;
  deck: string;
  suit: Suit;
  cluster: Cluster;
  cardName: string;
  isChildFocused: boolean;
  defaultMscPrompt?: string;
  description?: string;
  createdAt: string;
}

export interface Family {
  id: string;
  name: string;
  createdAt: string;
}

export interface FamilyMember {
  id: string;
  familyId: string;
  userId?: string;
  name: string;
  role: "partner_1" | "partner_2" | "other";
  email?: string;
  workPattern?: WorkPattern;
  createdAt: string;
}

export interface Child {
  id: string;
  familyId: string;
  name: string;
  dateOfBirth: string;
  createdAt: string;
}

export interface FamilyCard {
  id: string;
  familyId: string;
  cardId: string;
  ownerId?: string;
  backupOwnerId?: string;
  status: FamilyCardStatus;
  msc?: string;
  conceptionOwned: boolean;
  planningOwned: boolean;
  executionOwned: boolean;
  reviewFrequency: ReviewFrequency;
  nextReviewDate?: string;
  createdAt: string;
  updatedAt: string;
  card?: FairPlayCard;
  owner?: FamilyMember;
  backupOwner?: FamilyMember;
}

export interface FamilySetupInput {
  familyName: string;
  partner1Name: string;
  partner1Email: string;
  partner1WorkPattern: WorkPattern;
  partner2Name: string;
  partner2Email: string;
  partner2WorkPattern: WorkPattern;
  children: Array<{ name: string; dateOfBirth: string }>;
  childcareArrangements?: string;
  currentPressurePoints?: string[];
  householdPriorities?: string[];
}

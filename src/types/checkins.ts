export interface CheckIn {
  id: string;
  familyId: string;
  weekStart: string;
  completedAt?: string;
  overallStressScore?: number;
  fairnessScore?: number;
  relationshipScore?: number;
  notes?: string;
  createdAt: string;
  responses?: CheckInResponse[];
}

export interface CheckInResponse {
  id: string;
  checkInId: string;
  memberId: string;
  question: string;
  response: string;
  score?: number;
  createdAt: string;
}

export const CHECK_IN_QUESTIONS = [
  {
    key: "what_worked",
    prompt: "What worked well this week?",
    type: "text" as const,
  },
  {
    key: "what_felt_unfair",
    prompt: "What felt unfair or overwhelming?",
    type: "text" as const,
  },
  {
    key: "needs_rebalancing",
    prompt: "Is there a card or responsibility that needs rebalancing?",
    type: "text" as const,
  },
  {
    key: "msc_clarity",
    prompt: "Is there a card where the standard of care needs clarifying?",
    type: "text" as const,
  },
  {
    key: "personal_time",
    prompt: "Did you have enough protected personal time this week?",
    type: "score" as const,
  },
  {
    key: "fairness_score",
    prompt: "How fair did the overall distribution feel? (1–10)",
    type: "score" as const,
  },
  {
    key: "stress_score",
    prompt: "How would you rate your overall stress this week? (1–10, 10 = high)",
    type: "score" as const,
  },
  {
    key: "relationship_score",
    prompt: "How connected did you feel to your partner this week? (1–10)",
    type: "score" as const,
  },
] as const;

export type CheckInQuestionKey = (typeof CHECK_IN_QUESTIONS)[number]["key"];

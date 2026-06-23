export type RecommendationType =
  | "rebalance"
  | "msc_unclear"
  | "missing_owner"
  | "recurring_stress"
  | "content_suggestion"
  | "routine_improvement";

export type RecommendationStatus = "new" | "read" | "acted" | "dismissed";

export interface AIRecommendation {
  id: string;
  familyId: string;
  recommendationType: RecommendationType;
  title: string;
  body: string;
  relatedCardId?: string;
  status: RecommendationStatus;
  createdAt: string;
  relatedCard?: {
    cardName: string;
    suit: string;
  };
}

export interface CoachResponse {
  diagnosis: string;
  recommendations: string[];
  coupleConversationPrompt: string;
  contentSuggestions: Array<{
    title: string;
    description: string;
    link?: string;
  }>;
}

export interface CoachInput {
  familySummary: string;
  ownershipDistribution: string;
  checkInSummary: string;
  unresolvedCards: string;
}

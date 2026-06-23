"use client";

import type { AIRecommendation } from "../types/recommendations";

interface Props {
  recommendation: AIRecommendation;
  onStatusChange: (id: string, status: AIRecommendation["status"]) => Promise<void>;
}

const TYPE_LABELS: Record<AIRecommendation["recommendationType"], string> = {
  rebalance: "Rebalance",
  msc_unclear: "MSC clarity",
  missing_owner: "Missing owner",
  recurring_stress: "Stress pattern",
  content_suggestion: "Learn",
  routine_improvement: "Routine",
};

const TYPE_COLOURS: Record<AIRecommendation["recommendationType"], string> = {
  rebalance: "bg-blue-100 text-blue-800",
  msc_unclear: "bg-amber-100 text-amber-800",
  missing_owner: "bg-red-100 text-red-800",
  recurring_stress: "bg-orange-100 text-orange-800",
  content_suggestion: "bg-purple-100 text-purple-800",
  routine_improvement: "bg-green-100 text-green-800",
};

export function AIRecommendationCard({ recommendation, onStatusChange }: Props) {
  const { id, recommendationType, title, body, status, relatedCard } = recommendation;

  return (
    <div
      className={`bg-white rounded-xl border border-gray-200 p-5 shadow-sm transition-opacity ${
        status === "dismissed" ? "opacity-40" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full ${TYPE_COLOURS[recommendationType]}`}
            >
              {TYPE_LABELS[recommendationType]}
            </span>
            {relatedCard && (
              <span className="text-xs text-gray-500">
                re: {relatedCard.cardName}
              </span>
            )}
          </div>
          <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
          <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{body}</p>
        </div>
      </div>

      {status !== "dismissed" && (
        <div className="flex gap-2 mt-4">
          {status === "new" && (
            <button
              onClick={() => onStatusChange(id, "acted")}
              className="text-xs px-3 py-1.5 bg-gray-900 text-white rounded-lg hover:bg-gray-700"
            >
              Mark as acted
            </button>
          )}
          <button
            onClick={() => onStatusChange(id, status === "dismissed" ? "new" : "dismissed")}
            className="text-xs px-3 py-1.5 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}

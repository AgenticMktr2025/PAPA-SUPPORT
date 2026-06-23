"use client";

import type { LoadScores } from "../lib/scoring";

interface Props {
  scores: LoadScores;
  memberName: string;
}

const SCORE_ITEMS = [
  {
    key: "householdLoadScore" as keyof LoadScores,
    label: "Household load",
    description: "Your share of active responsibilities vs. the expected share",
    higherIsGood: false,
  },
  {
    key: "parentingLoadScore" as keyof LoadScores,
    label: "Parenting completeness",
    description: "Child-focused cards with full CPE ownership",
    higherIsGood: true,
  },
  {
    key: "mentalLoadRisk" as keyof LoadScores,
    label: "Mental load risk",
    description: "Cards where conception or planning isn't fully owned",
    higherIsGood: false,
  },
  {
    key: "relationshipScore" as keyof LoadScores,
    label: "Relationship investment",
    description: "Magic suit cards actively held",
    higherIsGood: true,
  },
  {
    key: "personalSpaceScore" as keyof LoadScores,
    label: "Personal space protected",
    description: "Unicorn Space card is held and active",
    higherIsGood: true,
  },
] as const;

function scoreColour(value: number, higherIsGood: boolean): string {
  const effective = higherIsGood ? value : 100 - value;
  if (effective >= 70) return "bg-green-500";
  if (effective >= 40) return "bg-amber-400";
  return "bg-red-500";
}

function scoreLabel(value: number, higherIsGood: boolean): string {
  const effective = higherIsGood ? value : 100 - value;
  if (effective >= 70) return "text-green-700";
  if (effective >= 40) return "text-amber-700";
  return "text-red-700";
}

export function LoadScorePanel({ scores, memberName }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <h2 className="font-semibold text-gray-900 mb-1">{memberName}'s load overview</h2>
      <p className="text-xs text-gray-500 mb-4">
        Based on current card ownership and CPE completion.
      </p>
      <div className="space-y-4">
        {SCORE_ITEMS.map(({ key, label, description, higherIsGood }) => {
          const value = scores[key];
          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">{label}</span>
                <span className={`text-sm font-bold ${scoreLabel(value, higherIsGood)}`}>
                  {value}%
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${scoreColour(value, higherIsGood)}`}
                  style={{ width: `${value}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-0.5">{description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import type { FamilyCard, FamilyMember } from "../types/family";
import { SUIT_ORDER, SUIT_COLOURS } from "../lib/cardUtils";
import {
  calculateOwnershipDistribution,
  calculateMentalLoadRisk,
  calculateUnownedRisk,
  calculateMscCompletionRate,
} from "../lib/scoring";

interface Props {
  familyCards: FamilyCard[];
  members: FamilyMember[];
}

export function FamilyDashboard({ familyCards, members }: Props) {
  const distribution = calculateOwnershipDistribution(familyCards);
  const mentalLoadRisk = calculateMentalLoadRisk(familyCards);
  const unownedRisk = calculateUnownedRisk(familyCards);
  const mscRate = calculateMscCompletionRate(familyCards);
  const activeCards = familyCards.filter((c) => c.status === "active");

  // Cards per suit
  const suitBreakdown = SUIT_ORDER.map((suit) => ({
    suit,
    count: activeCards.filter((c) => c.card?.suit === suit).length,
    colour: SUIT_COLOURS[suit],
  }));

  const totalAssigned = Object.values(distribution).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6">
      {/* Top stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Stat label="Active cards" value={activeCards.length} />
        <Stat label="Unowned cards" value={`${unownedRisk}%`} warning={unownedRisk > 20} />
        <Stat label="Mental load risk" value={`${mentalLoadRisk}%`} warning={mentalLoadRisk > 30} />
        <Stat label="MSC set" value={`${mscRate}%`} good={mscRate > 70} />
      </div>

      {/* Ownership distribution */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="font-semibold text-gray-900 mb-4">Ownership distribution</h2>
        {totalAssigned === 0 ? (
          <p className="text-sm text-gray-400">No cards assigned yet.</p>
        ) : (
          <div className="space-y-3">
            {members.map((m) => {
              const count = distribution[m.id] ?? 0;
              const pct = totalAssigned > 0 ? Math.round((count / totalAssigned) * 100) : 0;
              return (
                <div key={m.id}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{m.name}</span>
                    <span className="text-gray-500">{count} cards ({pct}%)</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Suit breakdown */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="font-semibold text-gray-900 mb-4">Cards by suit</h2>
        <div className="space-y-2">
          {suitBreakdown.map(({ suit, count, colour }) => (
            <div key={suit} className="flex items-center gap-3">
              <div className="w-24 shrink-0">
                <span className="text-xs font-medium text-gray-600">{suit}</span>
              </div>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: activeCards.length > 0 ? `${(count / activeCards.length) * 100}%` : "0%",
                    backgroundColor: colour,
                  }}
                />
              </div>
              <span className="text-xs text-gray-500 w-6 text-right shrink-0">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Cards needing attention */}
      <NeedsAttentionPanel familyCards={familyCards} />
    </div>
  );
}

function Stat({
  label,
  value,
  warning,
  good,
}: {
  label: string;
  value: string | number;
  warning?: boolean;
  good?: boolean;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p
        className={`text-2xl font-bold ${
          warning ? "text-red-600" : good ? "text-green-600" : "text-gray-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function NeedsAttentionPanel({ familyCards }: { familyCards: FamilyCard[] }) {
  const needs = familyCards.filter(
    (fc) =>
      fc.status === "active" &&
      (!fc.ownerId ||
        !fc.msc ||
        !fc.conceptionOwned ||
        !fc.planningOwned ||
        !fc.executionOwned)
  );

  if (needs.length === 0) return null;

  return (
    <div className="bg-amber-50 rounded-xl border border-amber-200 p-5">
      <h2 className="font-semibold text-amber-900 mb-3">
        {needs.length} card{needs.length > 1 ? "s" : ""} need attention
      </h2>
      <ul className="space-y-1">
        {needs.slice(0, 8).map((fc) => (
          <li key={fc.id} className="text-sm text-amber-800 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
            {fc.card?.cardName ?? fc.cardId}
            {!fc.ownerId && (
              <span className="text-xs text-amber-600">· no owner</span>
            )}
            {fc.ownerId && !fc.msc && (
              <span className="text-xs text-amber-600">· no MSC</span>
            )}
          </li>
        ))}
        {needs.length > 8 && (
          <li className="text-xs text-amber-600">…and {needs.length - 8} more</li>
        )}
      </ul>
    </div>
  );
}

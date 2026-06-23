"use client";

import { useState, useMemo } from "react";
import type { FairPlayCard, FamilyCard, FamilyMember, Suit } from "../types/family";
import { SUIT_ORDER, SUIT_COLOURS, groupCardsBySuit } from "../lib/cardUtils";
import { OwnershipCard } from "./OwnershipCard";

interface Props {
  cards: FairPlayCard[];
  familyCards: FamilyCard[];
  members: FamilyMember[];
  onAssign: (cardId: string, ownerId: string | null) => Promise<void>;
  onMscUpdate: (cardId: string, msc: string) => Promise<void>;
  onCpeUpdate: (
    cardId: string,
    field: "conceptionOwned" | "planningOwned" | "executionOwned",
    value: boolean
  ) => Promise<void>;
  onStatusChange: (cardId: string, status: FamilyCard["status"]) => Promise<void>;
  onActivate: (cardId: string) => Promise<void>;
}

export function CardLibrary({
  cards,
  familyCards,
  members,
  onAssign,
  onMscUpdate,
  onCpeUpdate,
  onStatusChange,
  onActivate,
}: Props) {
  const [suitFilter, setSuitFilter] = useState<Suit | "all">("all");
  const [childFilter, setChildFilter] = useState(false);
  const [search, setSearch] = useState("");

  const familyCardMap = useMemo(() => {
    const map = new Map<string, FamilyCard>();
    for (const fc of familyCards) map.set(fc.cardId, fc);
    return map;
  }, [familyCards]);

  const filteredCards = useMemo(() => {
    return cards.filter((c) => {
      if (suitFilter !== "all" && c.suit !== suitFilter) return false;
      if (childFilter && !c.isChildFocused) return false;
      if (search && !c.cardName.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [cards, suitFilter, childFilter, search]);

  const groupedFiltered = groupCardsBySuit(filteredCards);
  const suitsToShow = suitFilter === "all"
    ? SUIT_ORDER.filter((s) => groupedFiltered[s].length > 0)
    : [suitFilter];

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-2 items-center">
        <input
          type="search"
          placeholder="Search cards…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 w-48 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={() => setSuitFilter("all")}
          className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
            suitFilter === "all" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All suits
        </button>
        {SUIT_ORDER.map((suit) => (
          <button
            key={suit}
            onClick={() => setSuitFilter(suit === suitFilter ? "all" : suit)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
              suitFilter === suit ? "text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
            style={suitFilter === suit ? { backgroundColor: SUIT_COLOURS[suit] } : undefined}
          >
            {suit}
          </button>
        ))}
        <button
          onClick={() => setChildFilter((v) => !v)}
          className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
            childFilter ? "bg-amber-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          Child-focused only
        </button>
      </div>

      {/* Card groups */}
      {suitsToShow.map((suit) => {
        const suitCards = groupedFiltered[suit];
        if (!suitCards.length) return null;
        return (
          <section key={suit}>
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: SUIT_COLOURS[suit] }}
              />
              <h2 className="font-semibold text-gray-900 text-sm">{suit}</h2>
              <span className="text-xs text-gray-400">{suitCards.length} cards</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {suitCards.map((card) => {
                const familyCard = familyCardMap.get(card.id);
                if (familyCard) {
                  return (
                    <OwnershipCard
                      key={card.id}
                      familyCard={{ ...familyCard, card }}
                      members={members}
                      onAssign={onAssign}
                      onMscUpdate={onMscUpdate}
                      onCpeUpdate={onCpeUpdate}
                      onStatusChange={onStatusChange}
                    />
                  );
                }
                // Card not yet activated for this family
                return (
                  <div
                    key={card.id}
                    className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 flex flex-col justify-between"
                    style={{ borderTopColor: SUIT_COLOURS[suit], borderTopWidth: 4 }}
                  >
                    <div>
                      <p className="text-sm font-semibold text-gray-700">{card.cardName}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{card.cluster}</p>
                    </div>
                    <button
                      onClick={() => onActivate(card.id)}
                      className="mt-3 text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 self-start"
                    >
                      + Add to your deck
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {filteredCards.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-10">
          No cards match your filters.
        </p>
      )}
    </div>
  );
}

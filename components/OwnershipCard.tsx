"use client";

import { useState } from "react";
import type { FamilyCard, FamilyMember } from "../types/family";
import { calculateCpeScore } from "../lib/scoring";
import { SUIT_COLOURS } from "../lib/cardUtils";
import { MSCEditor } from "./MSCEditor";
import { CPEToggleGroup } from "./CPEToggleGroup";

interface Props {
  familyCard: FamilyCard;
  members: FamilyMember[];
  onAssign: (cardId: string, ownerId: string | null) => Promise<void>;
  onMscUpdate: (cardId: string, msc: string) => Promise<void>;
  onCpeUpdate: (
    cardId: string,
    field: "conceptionOwned" | "planningOwned" | "executionOwned",
    value: boolean
  ) => Promise<void>;
  onStatusChange: (cardId: string, status: FamilyCard["status"]) => Promise<void>;
}

export function OwnershipCard({
  familyCard,
  members,
  onAssign,
  onMscUpdate,
  onCpeUpdate,
  onStatusChange,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const card = familyCard.card;
  if (!card) return null;

  const cpeScore = calculateCpeScore(familyCard);
  const suitColour = SUIT_COLOURS[card.suit] ?? "#666";
  const owner = members.find((m) => m.id === familyCard.ownerId);
  const backup = members.find((m) => m.id === familyCard.backupOwnerId);

  const statusLabel: Record<FamilyCard["status"], string> = {
    active: "Active",
    paused: "Paused",
    needs_review: "Needs review",
  };

  return (
    <div
      className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden"
      style={{ borderTopColor: suitColour, borderTopWidth: 4 }}
    >
      <div
        className="flex items-start justify-between p-4 cursor-pointer"
        onClick={() => setExpanded((e) => !e)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full text-white"
              style={{ backgroundColor: suitColour }}
            >
              {card.suit}
            </span>
            {card.isChildFocused && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium">
                Child-focused
              </span>
            )}
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                familyCard.status === "active"
                  ? "bg-green-100 text-green-800"
                  : familyCard.status === "needs_review"
                  ? "bg-red-100 text-red-800"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {statusLabel[familyCard.status]}
            </span>
          </div>
          <h3 className="mt-1.5 font-semibold text-gray-900 text-sm leading-tight">
            {card.cardName}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">{card.cluster}</p>
        </div>

        <div className="flex items-center gap-3 ml-4 shrink-0">
          <div className="text-right">
            <div className="text-xs text-gray-500">CPE</div>
            <div
              className="text-sm font-bold"
              style={{ color: cpeScore === 100 ? "#22c55e" : cpeScore > 0 ? "#f59e0b" : "#ef4444" }}
            >
              {cpeScore}%
            </div>
          </div>
          <div className="text-gray-400 text-xs">{expanded ? "▲" : "▼"}</div>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-gray-100 p-4 space-y-4">
          {/* Owner assignment */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Owner
              </label>
              <select
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white"
                value={familyCard.ownerId ?? ""}
                onChange={(e) => onAssign(familyCard.id, e.target.value || null)}
              >
                <option value="">Unassigned</option>
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Backup owner
              </label>
              <div className="text-sm text-gray-500 py-2">
                {backup?.name ?? "None set"}
              </div>
            </div>
          </div>

          {/* CPE toggles */}
          <CPEToggleGroup
            conceptionOwned={familyCard.conceptionOwned}
            planningOwned={familyCard.planningOwned}
            executionOwned={familyCard.executionOwned}
            onChange={(field, value) => onCpeUpdate(familyCard.id, field, value)}
          />

          {/* MSC editor */}
          <MSCEditor
            msc={familyCard.msc ?? ""}
            placeholder={card.defaultMscPrompt ?? "Describe what 'done well' looks like for this responsibility…"}
            onSave={(msc) => onMscUpdate(familyCard.id, msc)}
          />

          {/* Status */}
          <div className="flex gap-2">
            {(["active", "paused", "needs_review"] as const).map((s) => (
              <button
                key={s}
                onClick={() => onStatusChange(familyCard.id, s)}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  familyCard.status === s
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {statusLabel[s]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState, useCallback } from "react";
import { CardLibrary } from "../../components/CardLibrary";
import type { FairPlayCard, FamilyCard, FamilyMember } from "../../types/family";

export default function CardsPage() {
  const [cards, setCards] = useState<FairPlayCard[]>([]);
  const [familyCards, setFamilyCards] = useState<FamilyCard[]>([]);
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const [allCards, myCards, mems] = await Promise.all([
      fetch("/api/cards").then((r) => r.json()),
      fetch("/api/family-cards").then((r) => r.json()),
      fetch("/api/family/members").then((r) => r.json()),
    ]);
    setCards(allCards);
    setFamilyCards(myCards);
    setMembers(mems);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleAssign(familyCardId: string, ownerId: string | null) {
    await fetch(`/api/family-cards/${familyCardId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ownerId }),
    });
    await load();
  }

  async function handleMscUpdate(familyCardId: string, msc: string) {
    await fetch(`/api/family-cards/${familyCardId}/msc`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msc }),
    });
    await load();
  }

  async function handleCpeUpdate(
    familyCardId: string,
    field: "conceptionOwned" | "planningOwned" | "executionOwned",
    value: boolean
  ) {
    await fetch(`/api/family-cards/${familyCardId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    });
    await load();
  }

  async function handleStatusChange(familyCardId: string, status: FamilyCard["status"]) {
    await fetch(`/api/family-cards/${familyCardId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await load();
  }

  async function handleActivate(cardId: string) {
    await fetch("/api/family-cards/assign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardId }),
    });
    await load();
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-sm text-gray-400">Loading card library…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Card library</h1>
          <p className="text-sm text-gray-500 mt-1">
            Browse and manage your Fair Play responsibilities. Add cards to your deck and assign owners.
          </p>
        </div>
        <CardLibrary
          cards={cards}
          familyCards={familyCards}
          members={members}
          onAssign={handleAssign}
          onMscUpdate={handleMscUpdate}
          onCpeUpdate={handleCpeUpdate}
          onStatusChange={handleStatusChange}
          onActivate={handleActivate}
        />
      </div>
    </div>
  );
}

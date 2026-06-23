"use client";

import { useEffect, useState } from "react";
import { FamilyDashboard } from "../../components/FamilyDashboard";
import { LoadScorePanel } from "../../components/LoadScorePanel";
import type { FamilyCard, FamilyMember } from "../../types/family";
import { calculateLoadScores } from "../../lib/scoring";

export default function DashboardPage() {
  const [familyCards, setFamilyCards] = useState<FamilyCard[]>([]);
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/family-cards").then((r) => r.json()),
      fetch("/api/family/members").then((r) => r.json()),
    ]).then(([cards, mems]) => {
      setFamilyCards(cards);
      setMembers(mems);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-sm text-gray-400">Loading dashboard…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Family dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            An overview of how your family operating system is running.
          </p>
        </div>

        <FamilyDashboard familyCards={familyCards} members={members} />

        {members.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-4">
            {members.map((m) => (
              <LoadScorePanel
                key={m.id}
                memberName={m.name}
                scores={calculateLoadScores(familyCards, m.id, members.length)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getMembers, createCheckIn } from "@/lib/serverFns";
import { WeeklyCheckInForm } from "@/components/WeeklyCheckInForm";
import type { FamilyMember } from "@/types/family";
import type { CheckInQuestionKey } from "@/types/checkins";

function getWeekStart(): string {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return monday.toISOString().split("T")[0];
}

export const Route = createFileRoute("/check-in/")({
  loader: () => getMembers(),
  component: CheckInPage,
});

function CheckInPage() {
  const members = Route.useLoaderData();
  const [activeMember, setActiveMember] = useState<FamilyMember>(members[0]);
  const weekStart = getWeekStart();

  async function handleSubmit(responses: Record<CheckInQuestionKey, string | number>) {
    await createCheckIn({ data: { weekStart, memberId: activeMember.id, responses } });
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Weekly check-in</h1>
          <p className="text-sm text-gray-500 mt-1">
            A five-minute review to keep your family operating system healthy.
          </p>
        </div>

        {members.length > 1 && (
          <div className="flex gap-2 mb-6">
            {members.map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveMember(m)}
                className={`text-sm px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeMember?.id === m.id
                    ? "bg-gray-900 text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        )}

        {activeMember ? (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <WeeklyCheckInForm
              key={activeMember.id}
              member={activeMember}
              weekStart={weekStart}
              onSubmit={handleSubmit}
            />
          </div>
        ) : (
          <p className="text-sm text-gray-400">No family members found.</p>
        )}
      </div>
    </div>
  );
}

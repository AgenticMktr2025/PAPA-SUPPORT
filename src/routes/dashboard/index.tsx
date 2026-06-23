import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getFamilyCards, getMembers } from "@/lib/serverFns";
import { FamilyDashboard } from "@/components/FamilyDashboard";
import { LoadScorePanel } from "@/components/LoadScorePanel";
import { calculateLoadScores } from "@/lib/scoring";

export const Route = createFileRoute("/dashboard/")({
  loader: async () => {
    const [familyCards, members] = await Promise.all([
      getFamilyCards(),
      getMembers(),
    ]);
    return { familyCards, members };
  },
  component: DashboardPage,
});

function DashboardPage() {
  const { familyCards, members } = Route.useLoaderData();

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

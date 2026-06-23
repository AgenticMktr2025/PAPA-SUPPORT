import { createFileRoute, useRouter } from "@tanstack/react-router";
import { getCards, getFamilyCards, getMembers, assignCard, updateFamilyCard, updateMsc } from "@/lib/serverFns";
import { CardLibrary } from "@/components/CardLibrary";
import type { FamilyCard } from "@/types/family";

export const Route = createFileRoute("/cards/")({
  loader: async () => {
    const [cards, familyCards, members] = await Promise.all([
      getCards({ data: {} }),
      getFamilyCards(),
      getMembers(),
    ]);
    return { cards, familyCards, members };
  },
  component: CardsPage,
});

function CardsPage() {
  const { cards, familyCards, members } = Route.useLoaderData();
  const router = useRouter();

  const reload = () => router.invalidate();

  async function handleAssign(familyCardId: string, ownerId: string | null) {
    await updateFamilyCard({ data: { id: familyCardId, updates: { ownerId: ownerId ?? undefined } } });
    await reload();
  }

  async function handleMscUpdate(familyCardId: string, msc: string) {
    await updateMsc({ data: { id: familyCardId, msc } });
    await reload();
  }

  async function handleCpeUpdate(
    familyCardId: string,
    field: "conceptionOwned" | "planningOwned" | "executionOwned",
    value: boolean
  ) {
    await updateFamilyCard({ data: { id: familyCardId, updates: { [field]: value } } });
    await reload();
  }

  async function handleStatusChange(familyCardId: string, status: FamilyCard["status"]) {
    await updateFamilyCard({ data: { id: familyCardId, updates: { status } } });
    await reload();
  }

  async function handleActivate(cardId: string) {
    await assignCard({ data: { cardId } });
    await reload();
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

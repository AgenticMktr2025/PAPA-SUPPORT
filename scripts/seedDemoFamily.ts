/**
 * seedDemoFamily.ts
 * Creates a demo family with cards assigned for local development.
 * Usage: npx ts-node scripts/seedDemoFamily.ts
 */

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  console.log("Seeding demo family…");

  // Family
  const { data: family, error: fErr } = await supabase
    .from("families")
    .insert({
      name: "Demo Family",
      pressure_points: ["Morning routines", "Bedtime", "School admin"],
      household_priorities: ["Shared ownership", "Relationship time"],
    })
    .select()
    .single();

  if (fErr || !family) throw new Error(fErr?.message ?? "Family insert failed");
  console.log("Family:", family.id);

  // Members
  const { data: members, error: mErr } = await supabase
    .from("family_members")
    .insert([
      { family_id: family.id, name: "Alex", role: "partner_1", work_pattern: "full-time" },
      { family_id: family.id, name: "Sam", role: "partner_2", work_pattern: "part-time" },
    ])
    .select();

  if (mErr || !members) throw new Error(mErr?.message ?? "Members insert failed");
  const [alex, sam] = members;
  console.log("Members:", alex.id, sam.id);

  // Children
  await supabase.from("children").insert([
    { family_id: family.id, name: "Mia", date_of_birth: "2020-03-15" },
    { family_id: family.id, name: "Leo", date_of_birth: "2022-09-01" },
  ]);

  // Fetch some cards to assign
  const { data: cards } = await supabase
    .from("cards")
    .select("id, card_name, suit")
    .in("card_name", [
      "Bedtime (Kids)",
      "Morning Routine (Kids)",
      "School Administration",
      "Meal Planning",
      "Groceries",
      "Date Night",
      "Cleaning",
      "Family Fun",
      "Drop-off & Pick-up",
      "Unicorn Space (Partner 1)",
      "Unicorn Space (Partner 2)",
    ]);

  if (!cards) throw new Error("No cards found — run importCards first");

  const today = new Date().toISOString().split("T")[0];

  const assignments = cards.map((card) => {
    const isAlexCard = [
      "Bedtime (Kids)",
      "School Administration",
      "Groceries",
      "Cleaning",
      "Unicorn Space (Partner 1)",
    ].includes(card.card_name);

    return {
      family_id: family.id,
      card_id: card.id,
      owner_id: isAlexCard ? alex.id : sam.id,
      backup_owner_id: isAlexCard ? sam.id : alex.id,
      status: "active",
      conception_owned: true,
      planning_owned: true,
      execution_owned: isAlexCard,
      review_frequency: "weekly",
      next_review_date: today,
      msc: null,
    };
  });

  const { error: fcErr } = await supabase.from("family_cards").insert(assignments);
  if (fcErr) throw new Error(fcErr.message);

  console.log(`Assigned ${assignments.length} cards.`);
  console.log("Demo family seed complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

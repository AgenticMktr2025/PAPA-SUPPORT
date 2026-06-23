import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "../../../lib/supabase";
import type { FamilySetupInput } from "../../../types/family";

export async function POST(req: NextRequest) {
  const supabase = createServerClient();
  const body: FamilySetupInput = await req.json();

  // Create family
  const { data: family, error: familyErr } = await supabase
    .from("families")
    .insert({
      name: body.familyName,
      childcare_arrangements: body.childcareArrangements ?? null,
      pressure_points: body.currentPressurePoints ?? [],
      household_priorities: body.householdPriorities ?? [],
    })
    .select()
    .single();

  if (familyErr || !family) {
    return NextResponse.json({ error: familyErr?.message }, { status: 500 });
  }

  // Create both partners
  const { error: membersErr } = await supabase.from("family_members").insert([
    {
      family_id: family.id,
      name: body.partner1Name,
      email: body.partner1Email,
      role: "partner_1",
      work_pattern: body.partner1WorkPattern,
    },
    {
      family_id: family.id,
      name: body.partner2Name,
      email: body.partner2Email,
      role: "partner_2",
      work_pattern: body.partner2WorkPattern,
    },
  ]);

  if (membersErr) {
    return NextResponse.json({ error: membersErr.message }, { status: 500 });
  }

  // Create children
  if (body.children?.length) {
    const { error: childrenErr } = await supabase.from("children").insert(
      body.children.map((c) => ({
        family_id: family.id,
        name: c.name || null,
        date_of_birth: c.dateOfBirth || null,
      }))
    );
    if (childrenErr) {
      return NextResponse.json({ error: childrenErr.message }, { status: 500 });
    }
  }

  return NextResponse.json({ familyId: family.id }, { status: 201 });
}

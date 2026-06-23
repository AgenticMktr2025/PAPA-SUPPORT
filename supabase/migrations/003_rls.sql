-- Migration 003: Row Level Security policies
-- Families only see their own data. Cards table is public (read-only for all authenticated users).

alter table families           enable row level security;
alter table family_members     enable row level security;
alter table children           enable row level security;
alter table cards              enable row level security;
alter table family_cards       enable row level security;
alter table check_ins          enable row level security;
alter table check_in_responses enable row level security;
alter table ai_recommendations enable row level security;

-- ─── helper: is this user a member of this family? ───────────────────────────

create or replace function is_family_member(p_family_id uuid)
returns boolean
language sql security definer stable as $$
  select exists (
    select 1 from family_members
    where family_id = p_family_id
      and user_id   = auth.uid()
  );
$$;

-- ─── families ────────────────────────────────────────────────────────────────

create policy "family members can read their family"
  on families for select
  using (is_family_member(id));

create policy "family members can update their family"
  on families for update
  using (is_family_member(id));

-- Allow insert so onboarding can create a family for a new user.
create policy "authenticated users can create a family"
  on families for insert
  with check (auth.role() = 'authenticated');

-- ─── family_members ──────────────────────────────────────────────────────────

create policy "family members can read their own members"
  on family_members for select
  using (is_family_member(family_id));

create policy "family members can insert members into their family"
  on family_members for insert
  with check (is_family_member(family_id) or auth.role() = 'authenticated');

create policy "family members can update members in their family"
  on family_members for update
  using (is_family_member(family_id));

-- ─── children ────────────────────────────────────────────────────────────────

create policy "family members can read their children"
  on children for select
  using (is_family_member(family_id));

create policy "family members can manage their children"
  on children for all
  using (is_family_member(family_id));

-- ─── cards (read-only for all authenticated users) ───────────────────────────

create policy "authenticated users can read cards"
  on cards for select
  using (auth.role() = 'authenticated');

-- ─── family_cards ─────────────────────────────────────────────────────────────

create policy "family members can read their family cards"
  on family_cards for select
  using (is_family_member(family_id));

create policy "family members can manage their family cards"
  on family_cards for all
  using (is_family_member(family_id));

-- ─── check_ins ───────────────────────────────────────────────────────────────

create policy "family members can read their check-ins"
  on check_ins for select
  using (is_family_member(family_id));

create policy "family members can manage their check-ins"
  on check_ins for all
  using (is_family_member(family_id));

-- ─── check_in_responses ──────────────────────────────────────────────────────

create policy "family members can read check-in responses"
  on check_in_responses for select
  using (
    exists (
      select 1 from check_ins ci
      where ci.id = check_in_id
        and is_family_member(ci.family_id)
    )
  );

create policy "members can insert their own responses"
  on check_in_responses for insert
  with check (
    member_id in (
      select id from family_members where user_id = auth.uid()
    )
  );

-- ─── ai_recommendations ──────────────────────────────────────────────────────

create policy "family members can read their recommendations"
  on ai_recommendations for select
  using (is_family_member(family_id));

create policy "family members can update recommendation status"
  on ai_recommendations for update
  using (is_family_member(family_id));

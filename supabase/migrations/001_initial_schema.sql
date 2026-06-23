-- Fathercraft Family OS — initial schema
-- Migration 001: core tables

create extension if not exists "pgcrypto";

-- ─── families ────────────────────────────────────────────────────────────────

create table if not exists families (
  id                      uuid primary key default gen_random_uuid(),
  name                    text not null,
  childcare_arrangements  text,
  pressure_points         text[],
  household_priorities    text[],
  created_at              timestamptz not null default now()
);

-- ─── family_members ──────────────────────────────────────────────────────────

create table if not exists family_members (
  id           uuid primary key default gen_random_uuid(),
  family_id    uuid not null references families(id) on delete cascade,
  user_id      uuid references auth.users(id) on delete set null,
  name         text not null,
  role         text not null check (role in ('partner_1', 'partner_2', 'other')),
  email        text,
  work_pattern text check (work_pattern in ('full-time', 'part-time', 'freelance', 'not-working', 'on-leave')),
  created_at   timestamptz not null default now()
);

-- ─── children ────────────────────────────────────────────────────────────────

create table if not exists children (
  id             uuid primary key default gen_random_uuid(),
  family_id      uuid not null references families(id) on delete cascade,
  name           text,
  date_of_birth  date,
  created_at     timestamptz not null default now()
);

-- ─── cards ───────────────────────────────────────────────────────────────────

create table if not exists cards (
  id                  uuid primary key default gen_random_uuid(),
  deck                text not null default 'Fair Play',
  suit                text not null check (suit in ('Home', 'Out', 'Caregiving', 'Magic', 'Wild', 'Unicorn Space')),
  cluster             text not null,
  card_name           text not null,
  is_child_focused    boolean not null default false,
  default_msc_prompt  text,
  description         text,
  created_at          timestamptz not null default now(),
  unique (deck, card_name)
);

-- ─── family_cards ─────────────────────────────────────────────────────────────

create table if not exists family_cards (
  id                uuid primary key default gen_random_uuid(),
  family_id         uuid not null references families(id) on delete cascade,
  card_id           uuid not null references cards(id),
  owner_id          uuid references family_members(id) on delete set null,
  backup_owner_id   uuid references family_members(id) on delete set null,
  status            text not null default 'active'
                      check (status in ('active', 'paused', 'needs_review')),
  msc               text,
  conception_owned  boolean not null default false,
  planning_owned    boolean not null default false,
  execution_owned   boolean not null default false,
  review_frequency  text not null default 'weekly'
                      check (review_frequency in ('weekly', 'monthly', 'quarterly')),
  next_review_date  date,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  unique (family_id, card_id)
);

create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger family_cards_updated_at
  before update on family_cards
  for each row execute procedure update_updated_at();

-- ─── check_ins ───────────────────────────────────────────────────────────────

create table if not exists check_ins (
  id                    uuid primary key default gen_random_uuid(),
  family_id             uuid not null references families(id) on delete cascade,
  week_start            date not null,
  completed_at          timestamptz,
  overall_stress_score  int check (overall_stress_score between 1 and 10),
  fairness_score        int check (fairness_score between 1 and 10),
  relationship_score    int check (relationship_score between 1 and 10),
  notes                 text,
  created_at            timestamptz not null default now(),
  unique (family_id, week_start)
);

-- ─── check_in_responses ──────────────────────────────────────────────────────

create table if not exists check_in_responses (
  id           uuid primary key default gen_random_uuid(),
  check_in_id  uuid not null references check_ins(id) on delete cascade,
  member_id    uuid not null references family_members(id) on delete cascade,
  question     text not null,
  response     text,
  score        int,
  created_at   timestamptz not null default now()
);

-- ─── ai_recommendations ──────────────────────────────────────────────────────

create table if not exists ai_recommendations (
  id                    uuid primary key default gen_random_uuid(),
  family_id             uuid not null references families(id) on delete cascade,
  recommendation_type   text not null
                          check (recommendation_type in (
                            'rebalance', 'msc_unclear', 'missing_owner',
                            'recurring_stress', 'content_suggestion', 'routine_improvement'
                          )),
  title                 text not null,
  body                  text not null,
  related_card_id       uuid references cards(id) on delete set null,
  status                text not null default 'new'
                          check (status in ('new', 'read', 'acted', 'dismissed')),
  created_at            timestamptz not null default now()
);

-- ─── indexes ─────────────────────────────────────────────────────────────────

create index if not exists idx_family_members_family on family_members(family_id);
create index if not exists idx_family_members_user  on family_members(user_id);
create index if not exists idx_children_family       on children(family_id);
create index if not exists idx_family_cards_family   on family_cards(family_id);
create index if not exists idx_family_cards_owner    on family_cards(owner_id);
create index if not exists idx_check_ins_family      on check_ins(family_id);
create index if not exists idx_ai_recs_family        on ai_recommendations(family_id);
create index if not exists idx_ai_recs_status        on ai_recommendations(status);

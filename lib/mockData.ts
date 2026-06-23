import type {
  FairPlayCard,
  FamilyCard,
  FamilyMember,
  Family,
  Child,
} from "../types/family";
import type { CheckIn } from "../types/checkins";
import type { AIRecommendation } from "../types/recommendations";

// ─── Canonical card list (all 100 Fair Play cards) ────────────────────────────

export const ALL_CARDS: FairPlayCard[] = [
  // HOME
  { id: "home-01", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Cleaning", isChildFocused: false, defaultMscPrompt: "All main rooms are clean and surfaces clear by Sunday evening.", createdAt: "" },
  { id: "home-02", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Dishes", isChildFocused: false, defaultMscPrompt: "Dishes are done before bed each night. Sink is clear by morning.", createdAt: "" },
  { id: "home-03", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Laundry", isChildFocused: false, defaultMscPrompt: "Laundry is washed, dried, and put away within 48 hours.", createdAt: "" },
  { id: "home-04", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Dry Cleaning", isChildFocused: false, defaultMscPrompt: "Items are collected and returned within the same week they are dropped off.", createdAt: "" },
  { id: "home-05", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Tidying & Clutter", isChildFocused: false, defaultMscPrompt: "Common areas are tidy before the household goes to sleep.", createdAt: "" },
  { id: "home-06", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Garbage & Recycling", isChildFocused: false, defaultMscPrompt: "Bins are taken out on collection day and returned the same day.", createdAt: "" },
  { id: "home-07", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Groceries", isChildFocused: true, defaultMscPrompt: "Weekly shop covers all meals, snacks, and children's items. Nothing runs out unexpectedly.", createdAt: "" },
  { id: "home-08", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Meal Planning", isChildFocused: true, defaultMscPrompt: "A weekly meal plan is made before the grocery shop. Children's dietary needs are included.", createdAt: "" },
  { id: "home-09", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Meal Prep & Cooking", isChildFocused: true, defaultMscPrompt: "Meals are ready at agreed times. Children's nutritional needs are met.", createdAt: "" },
  { id: "home-10", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Lunch Box", isChildFocused: false, defaultMscPrompt: "Lunch boxes are packed the night before. Nothing is forgotten.", createdAt: "" },
  { id: "home-11", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Household Supplies", isChildFocused: false, defaultMscPrompt: "Essentials are never fully depleted.", createdAt: "" },
  { id: "home-12", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Pest Control", isChildFocused: false, defaultMscPrompt: "Issues are identified and professional help is arranged within one week.", createdAt: "" },
  { id: "home-13", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Home Maintenance", isChildFocused: false, defaultMscPrompt: "Minor repairs handled within two weeks. Professionals booked for larger issues.", createdAt: "" },
  { id: "home-14", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Lawn & Garden", isChildFocused: false, defaultMscPrompt: "Lawn is mowed and garden is tidy. Seasonal tasks are planned in advance.", createdAt: "" },
  { id: "home-15", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Storage Organization", isChildFocused: false, defaultMscPrompt: "Storage areas are accessible and organised.", createdAt: "" },
  { id: "home-16", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Home Furnishings & Decor", isChildFocused: false, defaultMscPrompt: "Purchases are agreed jointly. Research and ordering are handled by the owner.", createdAt: "" },
  { id: "home-17", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Technology & IT", isChildFocused: false, defaultMscPrompt: "All home devices are functional. Wifi and streaming systems are managed.", createdAt: "" },
  { id: "home-18", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Electricity & Utilities", isChildFocused: false, defaultMscPrompt: "Bills are paid on time. Usage is monitored.", createdAt: "" },
  { id: "home-19", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Packing", isChildFocused: false, defaultMscPrompt: "All family members are packed and ready before departure.", createdAt: "" },
  { id: "home-20", deck: "Fair Play", suit: "Home", cluster: "Daily home", cardName: "Renters & Home Insurance", isChildFocused: false, defaultMscPrompt: "Policy is current, accurate, and renewed before expiry.", createdAt: "" },

  // OUT
  { id: "out-01", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Auto", isChildFocused: false, defaultMscPrompt: "Car is serviced, taxed, insured, and roadworthy.", createdAt: "" },
  { id: "out-02", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Bill Payment", isChildFocused: false, defaultMscPrompt: "All household bills are paid on time.", createdAt: "" },
  { id: "out-03", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Financial Planning", isChildFocused: false, defaultMscPrompt: "Budget is reviewed monthly. Savings and investments are tracked.", createdAt: "" },
  { id: "out-04", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Taxes", isChildFocused: false, defaultMscPrompt: "Tax returns are filed on time.", createdAt: "" },
  { id: "out-05", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Legal Documents", isChildFocused: false, defaultMscPrompt: "Wills, insurance documents, and contracts are current and stored securely.", createdAt: "" },
  { id: "out-06", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Home Purchase or Rental", isChildFocused: false, defaultMscPrompt: "Research, viewings, and applications are handled by the owner.", createdAt: "" },
  { id: "out-07", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Healthcare (Adults)", isChildFocused: false, defaultMscPrompt: "Both adults have a registered GP and dentist. Appointments are booked and attended.", createdAt: "" },
  { id: "out-08", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Grooming (Adults)", isChildFocused: false, defaultMscPrompt: "Hair and grooming appointments are booked and attended.", createdAt: "" },
  { id: "out-09", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Career Development", isChildFocused: false, defaultMscPrompt: "CPD, networking, and skill development are pursued proactively.", createdAt: "" },
  { id: "out-10", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Community Engagement", isChildFocused: false, defaultMscPrompt: "Local community involvement is maintained at a level the family is happy with.", createdAt: "" },
  { id: "out-11", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Philanthropy", isChildFocused: false, defaultMscPrompt: "Charitable giving and donations are managed intentionally and within budget.", createdAt: "" },
  { id: "out-12", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Volunteering", isChildFocused: false, defaultMscPrompt: "Volunteering commitments are managed without creating unexpected household burden.", createdAt: "" },
  { id: "out-13", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Friends (Couple)", isChildFocused: false, defaultMscPrompt: "Couple-level friendships are maintained with at least occasional social contact.", createdAt: "" },
  { id: "out-14", deck: "Fair Play", suit: "Out", cluster: "External admin", cardName: "Travel Booking", isChildFocused: false, defaultMscPrompt: "Flights, accommodation, and transfers are booked in advance.", createdAt: "" },

  // CAREGIVING
  { id: "care-01", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Bathing & Grooming (Kids)", isChildFocused: true, defaultMscPrompt: "Children are bathed regularly. Hair is clean and nails are trimmed.", createdAt: "" },
  { id: "care-02", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Bedtime (Kids)", isChildFocused: true, defaultMscPrompt: "Children are in bed by the agreed time with a consistent routine.", createdAt: "" },
  { id: "care-03", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Morning Routine (Kids)", isChildFocused: true, defaultMscPrompt: "Children are dressed, fed, and ready to leave on time every morning.", createdAt: "" },
  { id: "care-04", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Feeding (Kids)", isChildFocused: true, defaultMscPrompt: "Children eat nutritious meals and snacks at appropriate times.", createdAt: "" },
  { id: "care-05", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Clothing (Kids)", isChildFocused: true, defaultMscPrompt: "Children have clean, well-fitting, season-appropriate clothing at all times.", createdAt: "" },
  { id: "care-06", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Lunch Box", isChildFocused: true, defaultMscPrompt: "Lunch is packed the night before with a balanced meal and drink.", createdAt: "" },
  { id: "care-07", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Health Appointments (Kids)", isChildFocused: true, defaultMscPrompt: "Routine check-ups are booked. Illness appointments are arranged promptly.", createdAt: "" },
  { id: "care-08", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Dental (Kids)", isChildFocused: true, defaultMscPrompt: "Children attend six-monthly dental check-ups. Teeth are brushed twice daily.", createdAt: "" },
  { id: "care-09", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Illness (Kids)", isChildFocused: true, defaultMscPrompt: "Sick children are cared for. School or nursery is notified. GP is seen when needed.", createdAt: "" },
  { id: "care-10", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Discipline & Boundaries", isChildFocused: true, defaultMscPrompt: "Both parents apply consistent, agreed-upon boundaries calmly and clearly.", createdAt: "" },
  { id: "care-11", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Listening (Kids)", isChildFocused: true, defaultMscPrompt: "Children feel heard. The owner makes daily space for emotional check-ins.", createdAt: "" },
  { id: "care-12", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Hard Questions (Kids)", isChildFocused: true, defaultMscPrompt: "Difficult topics are answered honestly and age-appropriately.", createdAt: "" },
  { id: "care-13", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Worrying (About Kids)", isChildFocused: true, defaultMscPrompt: "Developmental and wellbeing concerns are tracked. Relevant support is sought when needed.", createdAt: "" },
  { id: "care-14", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Imagination & Play", isChildFocused: true, defaultMscPrompt: "Children have regular unstructured play time. The owner engages in imaginative play several times per week.", createdAt: "" },
  { id: "care-15", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Reading (Kids)", isChildFocused: true, defaultMscPrompt: "Books are read with children daily. Library visits or book selection is managed by the owner.", createdAt: "" },
  { id: "care-16", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Homework Help", isChildFocused: true, defaultMscPrompt: "Homework is completed on time with appropriate support.", createdAt: "" },
  { id: "care-17", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "School Administration", isChildFocused: true, defaultMscPrompt: "All school forms, portals, letters, and communications are managed and responded to promptly.", createdAt: "" },
  { id: "care-18", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Teacher Communication", isChildFocused: true, defaultMscPrompt: "The owner is the primary contact for school. Parent evenings are attended.", createdAt: "" },
  { id: "care-19", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Tutoring & Enrichment", isChildFocused: true, defaultMscPrompt: "Additional learning support or enrichment activities are researched, booked, and managed by the owner.", createdAt: "" },
  { id: "care-20", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Extracurricular Activities", isChildFocused: true, defaultMscPrompt: "Activities are chosen jointly. The owner manages booking, kit, and schedules.", createdAt: "" },
  { id: "care-21", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Drop-off & Pick-up", isChildFocused: true, defaultMscPrompt: "Children arrive on time and are collected promptly. Backup plans are agreed in advance.", createdAt: "" },
  { id: "care-22", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Playdates", isChildFocused: true, defaultMscPrompt: "Playdates are arranged, hosted, or coordinated by the owner.", createdAt: "" },
  { id: "care-23", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Friendship Cultivation (Kids)", isChildFocused: true, defaultMscPrompt: "Children's friendships are supported. The owner knows who their friends are.", createdAt: "" },
  { id: "care-24", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Parties (Kids)", isChildFocused: true, defaultMscPrompt: "Children's party invitations are tracked. RSVPs, gifts, and attendance are managed by the owner.", createdAt: "" },
  { id: "care-25", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Birthday Celebrations (Kids)", isChildFocused: true, defaultMscPrompt: "The owner plans, organises, and executes children's birthday parties.", createdAt: "" },
  { id: "care-26", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Nights Out & Babysitter", isChildFocused: true, defaultMscPrompt: "Babysitters are found, vetted, briefed, and booked.", createdAt: "" },
  { id: "care-27", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Kindness & Charitable Acts (Kids)", isChildFocused: true, defaultMscPrompt: "Children are involved in acts of giving and kindness regularly.", createdAt: "" },
  { id: "care-28", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Spiritual Development", isChildFocused: true, defaultMscPrompt: "Children's spiritual or values-based development is supported in line with family beliefs.", createdAt: "" },
  { id: "care-29", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Magic & Wonder (Kids)", isChildFocused: true, defaultMscPrompt: "The owner creates regular moments of joy, curiosity, and surprise for the children.", createdAt: "" },
  { id: "care-30", deck: "Fair Play", suit: "Caregiving", cluster: "Child care", cardName: "Special Needs", isChildFocused: false, defaultMscPrompt: "Any additional support, therapies, or accommodations are managed and coordinated by the owner.", createdAt: "" },

  // MAGIC
  { id: "magic-01", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Couple's Relationship", isChildFocused: false, defaultMscPrompt: "The owner actively tends to the health of the partnership through regular attention and check-ins.", createdAt: "" },
  { id: "magic-02", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Date Night", isChildFocused: false, defaultMscPrompt: "A date is planned and executed at least twice a month. Childcare is arranged by the owner.", createdAt: "" },
  { id: "magic-03", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Anniversary", isChildFocused: false, defaultMscPrompt: "Anniversary is remembered and marked with a meaningful gesture.", createdAt: "" },
  { id: "magic-04", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Calendar Management", isChildFocused: false, defaultMscPrompt: "Family calendar is kept up to date. All members are notified of commitments in advance.", createdAt: "" },
  { id: "magic-05", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Family Fun", isChildFocused: true, defaultMscPrompt: "At least one family fun activity is organised each week. Children are involved in choosing.", createdAt: "" },
  { id: "magic-06", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Family Meeting", isChildFocused: true, defaultMscPrompt: "A brief family meeting or check-in happens weekly. Children can contribute.", createdAt: "" },
  { id: "magic-07", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Traditions & Rituals", isChildFocused: true, defaultMscPrompt: "Family traditions are maintained and evolved as children grow.", createdAt: "" },
  { id: "magic-08", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Memory Making", isChildFocused: true, defaultMscPrompt: "Family moments are captured and stored. Photos are organised and accessible.", createdAt: "" },
  { id: "magic-09", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Keepsakes & Photos", isChildFocused: true, defaultMscPrompt: "Physical or digital keepsakes are created and maintained. Children's milestones are recorded.", createdAt: "" },
  { id: "magic-10", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Holiday Celebrations", isChildFocused: false, defaultMscPrompt: "Seasonal and religious holidays are planned, decorated for, and celebrated meaningfully.", createdAt: "" },
  { id: "magic-11", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Holiday Cards", isChildFocused: false, defaultMscPrompt: "Cards are sent on time. The list is maintained and updated annually.", createdAt: "" },
  { id: "magic-12", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Birthday Celebrations (Adults/Family)", isChildFocused: false, defaultMscPrompt: "Adult family birthdays are remembered, gifts are sourced, and plans are made.", createdAt: "" },
  { id: "magic-13", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Gift Buying", isChildFocused: false, defaultMscPrompt: "Gifts are thoughtful, on budget, and delivered on time.", createdAt: "" },
  { id: "magic-14", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Thank-you Notes", isChildFocused: false, defaultMscPrompt: "Thank-you notes are written and sent within one week of receiving a gift.", createdAt: "" },
  { id: "magic-15", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Cards & Correspondence", isChildFocused: false, defaultMscPrompt: "Cards are sent for significant occasions.", createdAt: "" },
  { id: "magic-16", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Hosting", isChildFocused: false, defaultMscPrompt: "The owner plans, prepares for, and hosts guests.", createdAt: "" },
  { id: "magic-17", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Extended Family", isChildFocused: false, defaultMscPrompt: "Relationships with extended family are maintained. Visits and calls are managed by the owner.", createdAt: "" },
  { id: "magic-18", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Vacation Planning", isChildFocused: false, defaultMscPrompt: "Holidays are researched, booked, and planned by the owner.", createdAt: "" },
  { id: "magic-19", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Weekend Plans", isChildFocused: false, defaultMscPrompt: "Weekend activities are planned in advance. Both partners and children have input.", createdAt: "" },
  { id: "magic-20", deck: "Fair Play", suit: "Magic", cluster: "Relationship rituals", cardName: "Couple's Friends", isChildFocused: false, defaultMscPrompt: "Couple-level social relationships are maintained.", createdAt: "" },

  // WILD
  { id: "wild-01", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Pregnancy & Birth", isChildFocused: false, defaultMscPrompt: "Appointments, classes, and preparations are managed. Birth plan is agreed.", createdAt: "" },
  { id: "wild-02", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "New Baby", isChildFocused: true, defaultMscPrompt: "Logistics of a new child joining are planned and executed.", createdAt: "" },
  { id: "wild-03", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "New Pet", isChildFocused: false, defaultMscPrompt: "Pet care, vet registration, insurance, and daily routines are managed by the owner.", createdAt: "" },
  { id: "wild-04", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Moving & Housing", isChildFocused: false, defaultMscPrompt: "All aspects of a move are planned, coordinated, and executed by the owner.", createdAt: "" },
  { id: "wild-05", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Major Home Projects", isChildFocused: false, defaultMscPrompt: "Projects are scoped, budgeted, contractor-managed, and completed to agreed standards.", createdAt: "" },
  { id: "wild-06", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Home Emergencies", isChildFocused: false, defaultMscPrompt: "Emergency situations are handled calmly and decisively.", createdAt: "" },
  { id: "wild-07", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Financial Setbacks", isChildFocused: false, defaultMscPrompt: "Financial crises are met with a clear plan. Support is sought if needed.", createdAt: "" },
  { id: "wild-08", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Job Changes", isChildFocused: false, defaultMscPrompt: "Career transitions are navigated with planning and clear communication to the family.", createdAt: "" },
  { id: "wild-09", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Serious Illness", isChildFocused: false, defaultMscPrompt: "Medical information is gathered and shared. Household adjustments are made promptly.", createdAt: "" },
  { id: "wild-10", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Medical Crises", isChildFocused: false, defaultMscPrompt: "Emergency medical situations are handled with urgency and care.", createdAt: "" },
  { id: "wild-11", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Mental Health", isChildFocused: false, defaultMscPrompt: "Mental health needs are acknowledged, supported, and professional help is sought when needed.", createdAt: "" },
  { id: "wild-12", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Aging & Elder Care", isChildFocused: false, defaultMscPrompt: "Elderly relatives' needs are assessed and appropriate support is arranged by the owner.", createdAt: "" },
  { id: "wild-13", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Death & Grieving", isChildFocused: false, defaultMscPrompt: "Practical and emotional aspects of bereavement are handled with compassion and organisation.", createdAt: "" },
  { id: "wild-14", deck: "Fair Play", suit: "Wild", cluster: "Major life events", cardName: "Difficult Conversations", isChildFocused: false, defaultMscPrompt: "Hard conversations are initiated and handled calmly, honestly, and with care for the relationship.", createdAt: "" },

  // UNICORN SPACE
  { id: "uni-01", deck: "Fair Play", suit: "Unicorn Space", cluster: "Personal space", cardName: "Unicorn Space (Partner 1)", isChildFocused: true, defaultMscPrompt: "Protected time for personal passions is scheduled, respected, and not cancelled without agreement.", createdAt: "" },
  { id: "uni-02", deck: "Fair Play", suit: "Unicorn Space", cluster: "Personal space", cardName: "Unicorn Space (Partner 2)", isChildFocused: true, defaultMscPrompt: "Protected time for personal passions is scheduled, respected, and not cancelled without agreement.", createdAt: "" },
];

// ─── Demo family ──────────────────────────────────────────────────────────────

export const DEMO_FAMILY: Family = {
  id: "demo-family-01",
  name: "Demo Family",
  createdAt: new Date().toISOString(),
};

export const DEMO_MEMBERS: FamilyMember[] = [
  {
    id: "member-alex",
    familyId: "demo-family-01",
    name: "Alex",
    role: "partner_1",
    email: "alex@example.com",
    workPattern: "full-time",
    createdAt: new Date().toISOString(),
  },
  {
    id: "member-sam",
    familyId: "demo-family-01",
    name: "Sam",
    role: "partner_2",
    email: "sam@example.com",
    workPattern: "part-time",
    createdAt: new Date().toISOString(),
  },
];

export const DEMO_CHILDREN: Child[] = [
  {
    id: "child-01",
    familyId: "demo-family-01",
    name: "Mia",
    dateOfBirth: "2020-03-15",
    createdAt: new Date().toISOString(),
  },
  {
    id: "child-02",
    familyId: "demo-family-01",
    name: "Leo",
    dateOfBirth: "2022-09-01",
    createdAt: new Date().toISOString(),
  },
];

// ─── Demo family cards (a realistic starting deck of 18 cards) ───────────────

function fc(
  cardId: string,
  ownerId: string,
  backupId: string,
  msc: string | null,
  c: boolean,
  p: boolean,
  e: boolean
): FamilyCard {
  const card = ALL_CARDS.find((c) => c.id === cardId)!;
  return {
    id: `fc-${cardId}`,
    familyId: "demo-family-01",
    cardId,
    ownerId,
    backupOwnerId: backupId,
    status: "active",
    msc,
    conceptionOwned: c,
    planningOwned: p,
    executionOwned: e,
    reviewFrequency: "weekly",
    nextReviewDate: new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    card,
    owner: DEMO_MEMBERS.find((m) => m.id === ownerId),
    backupOwner: DEMO_MEMBERS.find((m) => m.id === backupId),
  };
}

const A = "member-alex";
const S = "member-sam";

export const DEMO_FAMILY_CARDS: FamilyCard[] = [
  fc("care-02", S, A, "Children in bed by 7:30pm with bath, story, and lights out.", true, true, true),
  fc("care-03", A, S, null, true, true, false),
  fc("care-17", S, A, "All school comms responded to within 24 hours. Parent evenings always attended.", true, true, true),
  fc("home-07", S, A, "Weekend shop covers all meals and snacks. Online order placed by Thursday.", true, true, true),
  fc("home-08", S, A, null, true, false, false),
  fc("home-09", A, S, "Dinner is on the table by 6pm on weekdays.", true, true, true),
  fc("magic-02", A, S, null, false, false, false),
  fc("magic-05", A, S, "One family outing per weekend, chosen together on Friday evening.", true, true, true),
  fc("care-21", A, S, "School drop-off by 8:45am. Pick-up by 3:30pm or childminder notified.", true, true, true),
  fc("care-06", S, A, "Lunch packed night before. Hot and cold option, fruit, water.", true, true, true),
  fc("out-02", A, S, "All bills on direct debit. Any issues resolved within the same week.", true, true, true),
  fc("home-01", S, A, null, true, true, false),
  fc("care-14", A, S, "30 minutes of imaginative play at least 4 times per week.", true, true, true),
  fc("magic-04", S, A, "Family calendar updated every Sunday. Both partners notified of the week ahead.", true, true, true),
  fc("care-26", A, S, null, false, false, false),
  fc("uni-01", A, S, "Sunday mornings 7–9am protected for running. Not moved without two days' notice.", true, true, true),
  fc("uni-02", S, A, "Tuesday evenings 7:30–9:30pm protected for art class.", true, true, true),
  fc("out-03", A, S, null, true, false, false),
];

// ─── Demo check-in ────────────────────────────────────────────────────────────

export const DEMO_CHECK_INS: CheckIn[] = [
  {
    id: "checkin-01",
    familyId: "demo-family-01",
    weekStart: "2026-06-16",
    completedAt: "2026-06-22T19:30:00Z",
    overallStressScore: 6,
    fairnessScore: 7,
    relationshipScore: 6,
    createdAt: "2026-06-22T19:30:00Z",
    responses: [
      { id: "r-01", checkInId: "checkin-01", memberId: A, question: "What worked well this week?", response: "Morning routine was really smooth all week. Kids were ready early twice.", createdAt: "" },
      { id: "r-02", checkInId: "checkin-01", memberId: A, question: "What felt unfair or overwhelming?", response: "I'm still doing all the school admin. It builds up without notice.", createdAt: "" },
      { id: "r-03", checkInId: "checkin-01", memberId: S, question: "What worked well this week?", response: "Bedtimes were calm. Leo only got up once.", createdAt: "" },
      { id: "r-04", checkInId: "checkin-01", memberId: S, question: "What felt unfair or overwhelming?", response: "I feel like I'm carrying most of the mental planning load still.", createdAt: "" },
    ],
  },
];

// ─── Demo AI recommendations ──────────────────────────────────────────────────

export const DEMO_RECOMMENDATIONS: AIRecommendation[] = [
  {
    id: "rec-01",
    familyId: "demo-family-01",
    recommendationType: "rebalance",
    title: "Meal planning is partially unowned",
    body: "Sam owns groceries and execution of meals, but the planning stage isn't fully owned. This is a common source of invisible mental load — someone is doing the thinking but it's not formally acknowledged.",
    status: "new",
    createdAt: new Date().toISOString(),
  },
  {
    id: "rec-02",
    familyId: "demo-family-01",
    recommendationType: "msc_unclear",
    title: "Date Night has no agreed standard",
    body: "Date Night is assigned to Alex but has no MSC. Without a shared definition of what counts as a date night and how often, it's easy for this to slip. Try setting a simple standard together this week.",
    relatedCard: { cardName: "Date Night", suit: "Magic" },
    status: "new",
    createdAt: new Date().toISOString(),
  },
  {
    id: "rec-03",
    familyId: "demo-family-01",
    recommendationType: "content_suggestion",
    title: "Father's Ed: The bedtime handover",
    body: "Alex's morning routine ownership is strong on execution but planning isn't confirmed. The Father's Ed module on morning routines covers how to build a system both partners can run without briefing.",
    status: "new",
    createdAt: new Date().toISOString(),
  },
  {
    id: "rec-04",
    familyId: "demo-family-01",
    recommendationType: "recurring_stress",
    title: "Conversation starter for this week",
    body: "\"Which card do you wish you didn't own alone right now — and what would it look like to share it properly?\"",
    status: "read",
    createdAt: new Date().toISOString(),
  },
];

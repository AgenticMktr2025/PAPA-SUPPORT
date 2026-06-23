"""
Fair Play dataset builder.
Produces:
  1. fairplay_full.csv         — all 100 core cards + 2 Unicorn Space
  2. fairplay_children.csv     — 40-card children-focused subset
  3. fairplay_suit_counts.csv  — aggregated counts by family × suit
  4. fairplay_chart.png        — grouped bar chart
"""

import csv
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import numpy as np

OUTPUT_DIR = os.path.dirname(os.path.abspath(__file__))

# ---------------------------------------------------------------------------
# 1.  MASTER CARD TABLE
#     Columns: family, deck, suit, cluster, card_name, is_child_focused, notes
#
#     Core relationship deck = 100 cards + 2 Unicorn Space = 102 rows
#     is_child_focused marks the 40-card children-focused subset
# ---------------------------------------------------------------------------

DECK = "Fair Play"

# (suit, cluster, card_name, is_child_focused, notes)
CORE_CARDS = [
    # ── HOME ──────────────────────────────────────────────────────────────
    ("Home", "Daily home", "Cleaning",                          False, ""),
    ("Home", "Daily home", "Dishes",                            False, ""),
    ("Home", "Daily home", "Laundry",                           False, ""),
    ("Home", "Daily home", "Dry Cleaning",                      False, ""),
    ("Home", "Daily home", "Tidying & Clutter",                 False, ""),
    ("Home", "Daily home", "Garbage & Recycling",               False, ""),
    ("Home", "Daily home", "Groceries",                         True,  "Included in children subset as meal/feeding foundation"),
    ("Home", "Daily home", "Meal Planning",                     True,  ""),
    ("Home", "Daily home", "Meal Prep & Cooking",               True,  ""),
    ("Home", "Daily home", "Lunch Box",                         False, "Lunch box for kids handled separately in Caregiving"),
    ("Home", "Daily home", "Household Supplies",                False, "Toilet paper, cleaning products, staples"),
    ("Home", "Daily home", "Pest Control",                      False, ""),
    ("Home", "Daily home", "Home Maintenance",                  False, ""),
    ("Home", "Daily home", "Lawn & Garden",                     False, ""),
    ("Home", "Daily home", "Storage Organization",              False, ""),
    ("Home", "Daily home", "Home Furnishings & Decor",          False, ""),
    ("Home", "Daily home", "Technology & IT",                   False, "Home devices, wifi, streaming"),
    ("Home", "Daily home", "Electricity & Utilities",           False, ""),
    ("Home", "Daily home", "Packing",                           False, "Travel and overnight packing"),
    ("Home", "Daily home", "Renters & Home Insurance",          False, ""),

    # ── OUT ───────────────────────────────────────────────────────────────
    ("Out", "External admin", "Auto",                           False, ""),
    ("Out", "External admin", "Bill Payment",                   False, ""),
    ("Out", "External admin", "Financial Planning",             False, "Investments, savings, budgeting"),
    ("Out", "External admin", "Taxes",                          False, ""),
    ("Out", "External admin", "Legal Documents",                False, "Wills, insurance, contracts"),
    ("Out", "External admin", "Home Purchase or Rental",        False, ""),
    ("Out", "External admin", "Healthcare (Adults)",            False, ""),
    ("Out", "External admin", "Grooming (Adults)",              False, ""),
    ("Out", "External admin", "Career Development",             False, ""),
    ("Out", "External admin", "Community Engagement",           False, ""),
    ("Out", "External admin", "Philanthropy",                   False, ""),
    ("Out", "External admin", "Volunteering",                   False, ""),
    ("Out", "External admin", "Friends (Couple)",               False, "Maintaining couple-level friendships"),
    ("Out", "External admin", "Travel Booking",                 False, ""),

    # ── CAREGIVING ────────────────────────────────────────────────────────
    ("Caregiving", "Child care", "Bathing & Grooming (Kids)",   True,  ""),
    ("Caregiving", "Child care", "Bedtime (Kids)",              True,  ""),
    ("Caregiving", "Child care", "Morning Routine (Kids)",      True,  ""),
    ("Caregiving", "Child care", "Feeding (Kids)",              True,  ""),
    ("Caregiving", "Child care", "Clothing (Kids)",             True,  ""),
    ("Caregiving", "Child care", "Lunch Box",                   True,  ""),
    ("Caregiving", "Child care", "Health Appointments (Kids)",  True,  ""),
    ("Caregiving", "Child care", "Dental (Kids)",               True,  ""),
    ("Caregiving", "Child care", "Illness (Kids)",              True,  ""),
    ("Caregiving", "Child care", "Discipline & Boundaries",     True,  ""),
    ("Caregiving", "Child care", "Listening (Kids)",            True,  "Emotional attunement and availability"),
    ("Caregiving", "Child care", "Hard Questions (Kids)",       True,  "Death, sex, values, identity"),
    ("Caregiving", "Child care", "Worrying (About Kids)",       True,  "Mental load of child welfare"),
    ("Caregiving", "Child care", "Imagination & Play",          True,  ""),
    ("Caregiving", "Child care", "Reading (Kids)",              True,  ""),
    ("Caregiving", "Child care", "Homework Help",               True,  ""),
    ("Caregiving", "Child care", "School Administration",       True,  "Forms, portals, communications"),
    ("Caregiving", "Child care", "Teacher Communication",       True,  ""),
    ("Caregiving", "Child care", "Tutoring & Enrichment",       True,  ""),
    ("Caregiving", "Child care", "Extracurricular Activities",  True,  ""),
    ("Caregiving", "Child care", "Drop-off & Pick-up",          True,  ""),
    ("Caregiving", "Child care", "Playdates",                   True,  ""),
    ("Caregiving", "Child care", "Friendship Cultivation (Kids)", True, ""),
    ("Caregiving", "Child care", "Parties (Kids)",              True,  ""),
    ("Caregiving", "Child care", "Birthday Celebrations (Kids)", True, "Friends' birthday logistics"),
    ("Caregiving", "Child care", "Nights Out & Babysitter",     True,  "Finding, booking, briefing caregivers"),
    ("Caregiving", "Child care", "Kindness & Charitable Acts (Kids)", True, "Teaching empathy and giving"),
    ("Caregiving", "Child care", "Spiritual Development",       True,  ""),
    ("Caregiving", "Child care", "Magic & Wonder (Kids)",       True,  "Cultivating joy, curiosity, surprise"),
    ("Caregiving", "Child care", "Special Needs",               False, "Only relevant when applicable"),

    # ── MAGIC ─────────────────────────────────────────────────────────────
    ("Magic", "Relationship rituals", "Couple's Relationship",  False, "Tending to the partnership itself"),
    ("Magic", "Relationship rituals", "Date Night",             False, ""),
    ("Magic", "Relationship rituals", "Anniversary",            False, ""),
    ("Magic", "Relationship rituals", "Calendar Management",    False, "Family-wide scheduling"),
    ("Magic", "Relationship rituals", "Family Fun",             True,  ""),
    ("Magic", "Relationship rituals", "Family Meeting",         True,  "Regular check-ins as a family unit"),
    ("Magic", "Relationship rituals", "Traditions & Rituals",   True,  ""),
    ("Magic", "Relationship rituals", "Memory Making",          True,  "Photos, albums, storytelling"),
    ("Magic", "Relationship rituals", "Keepsakes & Photos",     True,  ""),
    ("Magic", "Relationship rituals", "Holiday Celebrations",   False, ""),
    ("Magic", "Relationship rituals", "Holiday Cards",          False, ""),
    ("Magic", "Relationship rituals", "Birthday Celebrations (Adults/Family)", False, ""),
    ("Magic", "Relationship rituals", "Gift Buying",            False, ""),
    ("Magic", "Relationship rituals", "Thank-you Notes",        False, ""),
    ("Magic", "Relationship rituals", "Cards & Correspondence", False, ""),
    ("Magic", "Relationship rituals", "Hosting",                False, ""),
    ("Magic", "Relationship rituals", "Extended Family",        False, ""),
    ("Magic", "Relationship rituals", "Vacation Planning",      False, ""),
    ("Magic", "Relationship rituals", "Weekend Plans",          False, ""),
    ("Magic", "Relationship rituals", "Couple's Friends",       False, "Social life as a couple"),

    # ── WILD ──────────────────────────────────────────────────────────────
    ("Wild", "Major life events", "Pregnancy & Birth",          False, ""),
    ("Wild", "Major life events", "New Baby",                   True,  "Logistics of a new child joining"),
    ("Wild", "Major life events", "New Pet",                    False, ""),
    ("Wild", "Major life events", "Moving & Housing",           False, ""),
    ("Wild", "Major life events", "Major Home Projects",        False, ""),
    ("Wild", "Major life events", "Home Emergencies",           False, ""),
    ("Wild", "Major life events", "Financial Setbacks",         False, ""),
    ("Wild", "Major life events", "Job Changes",                False, ""),
    ("Wild", "Major life events", "Serious Illness",            False, ""),
    ("Wild", "Major life events", "Medical Crises",             False, ""),
    ("Wild", "Major life events", "Mental Health",              False, ""),
    ("Wild", "Major life events", "Aging & Elder Care",         False, ""),
    ("Wild", "Major life events", "Death & Grieving",           False, ""),
    ("Wild", "Major life events", "Difficult Conversations",    False, ""),

    # ── UNICORN SPACE ─────────────────────────────────────────────────────
    ("Unicorn Space", "Personal space", "Unicorn Space (Partner 1)", True, "Protected time for personal passions"),
    ("Unicorn Space", "Personal space", "Unicorn Space (Partner 2)", True, "Protected time for personal passions"),
]

assert len(CORE_CARDS) == 100, f"Expected 100 rows, got {len(CORE_CARDS)}"

# ---------------------------------------------------------------------------
# 2.  BUILD ROWS
# ---------------------------------------------------------------------------

def make_row(family, suit, cluster, card_name, is_child_focused, notes):
    return {
        "family": family,
        "deck": DECK,
        "suit": suit,
        "cluster": cluster,
        "card_name": card_name,
        "is_child_focused": str(is_child_focused).lower(),
        "notes": notes,
    }

FIELDNAMES = ["family", "deck", "suit", "cluster", "card_name", "is_child_focused", "notes"]

core_rows = [
    make_row("Core relationship deck", suit, cluster, name, child, notes)
    for suit, cluster, name, child, notes in CORE_CARDS
]

# Children-focused subset: same cards where is_child_focused == true, family label changed
child_rows = [
    make_row("Children-focused subset", suit, cluster, name, True, notes)
    for suit, cluster, name, child, notes in CORE_CARDS
    if child
]

child_count = len(child_rows)
assert child_count == 40, f"Expected 40 child-focused cards, got {child_count}"

# ---------------------------------------------------------------------------
# 3.  WRITE CSV FILES
# ---------------------------------------------------------------------------

def write_csv(path, rows):
    with open(path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDNAMES)
        writer.writeheader()
        writer.writerows(rows)
    print(f"  Written: {os.path.basename(path)}  ({len(rows)} rows)")

write_csv(os.path.join(OUTPUT_DIR, "fairplay_full.csv"), core_rows)
write_csv(os.path.join(OUTPUT_DIR, "fairplay_children.csv"), child_rows)

# ---------------------------------------------------------------------------
# 4.  AGGREGATED COUNTS CSV
# ---------------------------------------------------------------------------

from collections import defaultdict

SUIT_ORDER = ["Home", "Out", "Caregiving", "Magic", "Wild", "Unicorn Space"]

counts = defaultdict(lambda: defaultdict(int))
for r in core_rows:
    counts["Core relationship deck"][r["suit"]] += 1
for r in child_rows:
    counts["Children-focused subset"][r["suit"]] += 1

agg_rows = []
for family in ["Core relationship deck", "Children-focused subset"]:
    for suit in SUIT_ORDER:
        agg_rows.append({
            "family": family,
            "deck": DECK,
            "suit": suit,
            "card_count": counts[family].get(suit, 0),
        })

agg_path = os.path.join(OUTPUT_DIR, "fairplay_suit_counts.csv")
with open(agg_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["family", "deck", "suit", "card_count"])
    writer.writeheader()
    writer.writerows(agg_rows)
print(f"  Written: fairplay_suit_counts.csv  ({len(agg_rows)} rows)")

# ---------------------------------------------------------------------------
# 5.  GROUPED BAR CHART
# ---------------------------------------------------------------------------

core_counts  = [counts["Core relationship deck"].get(s, 0)  for s in SUIT_ORDER]
child_counts = [counts["Children-focused subset"].get(s, 0) for s in SUIT_ORDER]

x = np.arange(len(SUIT_ORDER))
width = 0.38

COLOUR_CORE  = "#2B6CB0"   # deep blue
COLOUR_CHILD = "#E07B39"   # warm amber

fig, ax = plt.subplots(figsize=(11, 6.5))
fig.patch.set_facecolor("#FAFAFA")
ax.set_facecolor("#FAFAFA")

bars1 = ax.bar(x - width / 2, core_counts,  width, label="Core relationship deck",  color=COLOUR_CORE,  edgecolor="white", linewidth=0.8)
bars2 = ax.bar(x + width / 2, child_counts, width, label="Children-focused subset", color=COLOUR_CHILD, edgecolor="white", linewidth=0.8)

# Value labels
for bar in bars1:
    h = bar.get_height()
    if h:
        ax.text(bar.get_x() + bar.get_width() / 2, h + 0.25, str(h),
                ha="center", va="bottom", fontsize=9, color=COLOUR_CORE, fontweight="bold")

for bar in bars2:
    h = bar.get_height()
    if h:
        ax.text(bar.get_x() + bar.get_width() / 2, h + 0.25, str(h),
                ha="center", va="bottom", fontsize=9, color=COLOUR_CHILD, fontweight="bold")

ax.set_xticks(x)
ax.set_xticklabels(SUIT_ORDER, fontsize=11)
ax.set_xlabel("Suit", fontsize=12, labelpad=8)
ax.set_ylabel("Cards", fontsize=12, labelpad=8)
ax.set_ylim(0, max(core_counts + child_counts) + 5)
ax.yaxis.set_major_locator(plt.MaxNLocator(integer=True))
ax.grid(axis="y", linestyle="--", alpha=0.5, color="#CCCCCC")
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)

ax.set_title("Fair Play cards by suit (combined list)", fontsize=15, fontweight="bold", pad=14)
ax.text(0.5, 1.02,
        "Core relationship deck (102 cards) vs. Children-focused subset (40 cards)",
        transform=ax.transAxes, ha="center", fontsize=9, color="#555555")

legend_handles = [
    mpatches.Patch(color=COLOUR_CORE,  label="Core relationship deck"),
    mpatches.Patch(color=COLOUR_CHILD, label="Children-focused subset"),
]
ax.legend(handles=legend_handles, loc="upper right", framealpha=0.9, fontsize=10)

plt.tight_layout()
chart_path = os.path.join(OUTPUT_DIR, "fairplay_chart.png")
plt.savefig(chart_path, dpi=150, bbox_inches="tight")
print(f"  Written: fairplay_chart.png")

# ---------------------------------------------------------------------------
# 6.  SUMMARY PRINT
# ---------------------------------------------------------------------------

print("\n── Suit counts ──────────────────────────────────────────")
print(f"{'Suit':<20} {'Core':>6} {'Children':>10}")
print("─" * 40)
for suit in SUIT_ORDER:
    c = counts["Core relationship deck"].get(suit, 0)
    k = counts["Children-focused subset"].get(suit, 0)
    print(f"{suit:<20} {c:>6} {k:>10}")
print("─" * 40)
print(f"{'TOTAL':<20} {sum(core_counts):>6} {sum(child_counts):>10}")
print("Done.")

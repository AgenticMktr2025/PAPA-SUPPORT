/**
 * importCards.ts
 * Seeds the cards table from fairplay_full.csv.
 * Usage: npx ts-node scripts/importCards.ts
 */

import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

function parseCSV(raw: string): Record<string, string>[] {
  const lines = raw.trim().split("\n");
  const headers = parseCSVLine(lines[0]);
  return lines.slice(1).map((line) => {
    const values = parseCSVLine(line);
    return Object.fromEntries(headers.map((h, i) => [h, values[i] ?? ""]));
  });
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

async function main() {
  const csvPath = path.join(__dirname, "../data/fairplay_full.csv");
  const raw = fs.readFileSync(csvPath, "utf-8");
  const rows = parseCSV(raw);

  // Only insert core deck rows (not children subset duplicates)
  const coreRows = rows.filter((r) => r.family === "Core relationship deck");

  const inserts = coreRows.map((r) => ({
    deck: r.deck,
    suit: r.suit,
    cluster: r.cluster,
    card_name: r.card_name,
    is_child_focused: r.is_child_focused === "true",
    default_msc_prompt: null,
    description: r.notes || null,
  }));

  console.log(`Importing ${inserts.length} cards…`);

  const { error } = await supabase
    .from("cards")
    .upsert(inserts, { onConflict: "deck,card_name" });

  if (error) {
    console.error("Import failed:", error.message);
    process.exit(1);
  }

  console.log("Done.");
}

main();

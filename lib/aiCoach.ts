import type { CoachInput, CoachResponse } from "../types/recommendations";

export function buildFamilyCoachPrompt(input: CoachInput): string {
  return `You are the Fathercraft Family Coach.

Your role is to help parents build a fair, calm, and well-functioning family operating system inspired by the Fair Play method.

Guidelines:
- Do not blame either parent.
- Do not frame the issue as one partner failing.
- Use warm, practical, father-positive language.
- Focus on systems, not character.
- Acknowledge that family life is genuinely complex and demanding.

Review the following family data:

Family summary:
${input.familySummary}

Ownership distribution:
${input.ownershipDistribution}

Recent weekly check-in:
${input.checkInSummary}

Unresolved or unclear cards:
${input.unresolvedCards}

Return a JSON object with this exact shape:
{
  "diagnosis": "One short paragraph describing the main pattern you see.",
  "recommendations": [
    "First practical recommendation.",
    "Second practical recommendation.",
    "Third practical recommendation."
  ],
  "coupleConversationPrompt": "A single open question the couple could use to start a productive conversation this week.",
  "contentSuggestions": [
    {
      "title": "Suggested Father's Ed topic or content area",
      "description": "Why this is relevant to this family right now."
    }
  ]
}

Return only valid JSON. Do not include any prose outside the JSON object.`;
}

export function parseFamilySummary(params: {
  familyName: string;
  partner1Name: string;
  partner2Name: string;
  childCount: number;
  activeCardCount: number;
  partner1CardCount: number;
  partner2CardCount: number;
  mentalLoadRisk: number;
}): string {
  return `Family: ${params.familyName}
Partners: ${params.partner1Name} and ${params.partner2Name}
Children: ${params.childCount}
Active responsibilities: ${params.activeCardCount}
${params.partner1Name} owns: ${params.partner1CardCount} cards
${params.partner2Name} owns: ${params.partner2CardCount} cards
Mental load risk (incomplete CPE): ${params.mentalLoadRisk}%`;
}

export function parseOwnershipDistribution(params: {
  distribution: Record<string, number>;
  memberNames: Record<string, string>;
  suitBreakdown: Record<string, Record<string, number>>;
}): string {
  const lines: string[] = [];

  for (const [memberId, count] of Object.entries(params.distribution)) {
    const name = params.memberNames[memberId] ?? memberId;
    lines.push(`${name}: ${count} cards`);

    const suits = params.suitBreakdown[memberId];
    if (suits) {
      for (const [suit, suitCount] of Object.entries(suits)) {
        lines.push(`  - ${suit}: ${suitCount}`);
      }
    }
  }

  return lines.join("\n");
}

export function parseCheckInSummary(params: {
  weekStart: string;
  fairnessScore?: number;
  stressScore?: number;
  relationshipScore?: number;
  partner1Responses: Record<string, string>;
  partner2Responses: Record<string, string>;
  partner1Name: string;
  partner2Name: string;
}): string {
  const lines = [
    `Week of: ${params.weekStart}`,
    `Fairness score: ${params.fairnessScore ?? "not provided"}/10`,
    `Stress score: ${params.stressScore ?? "not provided"}/10`,
    `Relationship score: ${params.relationshipScore ?? "not provided"}/10`,
    "",
    `${params.partner1Name}:`,
    `  What worked: ${params.partner1Responses["what_worked"] ?? "—"}`,
    `  What felt unfair: ${params.partner1Responses["what_felt_unfair"] ?? "—"}`,
    "",
    `${params.partner2Name}:`,
    `  What worked: ${params.partner2Responses["what_worked"] ?? "—"}`,
    `  What felt unfair: ${params.partner2Responses["what_felt_unfair"] ?? "—"}`,
  ];
  return lines.join("\n");
}

export async function generateCoachRecommendations(
  input: CoachInput,
  apiKey: string,
  model = "gpt-4o-mini"
): Promise<CoachResponse> {
  const prompt = buildFamilyCoachPrompt(input);

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("No content returned from AI coach");
  }

  return JSON.parse(content) as CoachResponse;
}

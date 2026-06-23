"use client";

import { useEffect, useState } from "react";
import { AIRecommendationCard } from "../../components/AIRecommendationCard";
import type { AIRecommendation } from "../../types/recommendations";

export default function CoachPage() {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [generating, setGenerating] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loadRecs() {
    const recs = await fetch("/api/coach/recommendations").then((r) => r.json());
    setRecommendations(recs);
    setLoading(false);
  }

  useEffect(() => { loadRecs(); }, []);

  async function handleGenerate() {
    setGenerating(true);
    await fetch("/api/coach/recommendations", { method: "POST" });
    await loadRecs();
    setGenerating(false);
  }

  async function handleStatusChange(id: string, status: AIRecommendation["status"]) {
    await fetch(`/api/coach/recommendations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setRecommendations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  }

  const visible = recommendations.filter((r) => r.status !== "dismissed");
  const dismissed = recommendations.filter((r) => r.status === "dismissed");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Family coach</h1>
            <p className="text-sm text-gray-500 mt-1">
              AI-powered recommendations to help your family system run better.
            </p>
          </div>
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="text-sm px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 shrink-0"
          >
            {generating ? "Generating…" : "New recommendations"}
          </button>
        </div>

        {loading ? (
          <p className="text-sm text-gray-400">Loading…</p>
        ) : visible.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
            <p className="text-sm text-gray-500 mb-3">No active recommendations.</p>
            <p className="text-xs text-gray-400">
              Generate your first coaching session to get started.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {visible.map((rec) => (
              <AIRecommendationCard
                key={rec.id}
                recommendation={rec}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}

        {dismissed.length > 0 && (
          <details className="text-sm text-gray-400">
            <summary className="cursor-pointer hover:text-gray-600">
              {dismissed.length} dismissed recommendation{dismissed.length > 1 ? "s" : ""}
            </summary>
            <div className="mt-3 space-y-3">
              {dismissed.map((rec) => (
                <AIRecommendationCard
                  key={rec.id}
                  recommendation={rec}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          </details>
        )}
      </div>
    </div>
  );
}

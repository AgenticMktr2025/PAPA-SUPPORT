"use client";

import { useState } from "react";
import type { FamilyMember } from "../types/family";
import { CHECK_IN_QUESTIONS, type CheckInQuestionKey } from "../types/checkins";

interface Props {
  member: FamilyMember;
  weekStart: string;
  onSubmit: (responses: Record<CheckInQuestionKey, string | number>) => Promise<void>;
}

export function WeeklyCheckInForm({ member, weekStart, onSubmit }: Props) {
  const [responses, setResponses] = useState<Record<string, string | number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  function set(key: string, value: string | number) {
    setResponses((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(responses as Record<CheckInQuestionKey, string | number>);
      setDone(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-3">✓</div>
        <h2 className="font-semibold text-gray-900 text-lg">Check-in complete</h2>
        <p className="text-sm text-gray-500 mt-1">
          Thanks, {member.name}. Your responses for the week of {weekStart} are saved.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="font-semibold text-gray-900 text-lg">
          Weekly check-in — {member.name}
        </h2>
        <p className="text-sm text-gray-500 mt-0.5">Week of {weekStart}</p>
      </div>

      {CHECK_IN_QUESTIONS.map(({ key, prompt, type }) => (
        <div key={key}>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            {prompt}
          </label>
          {type === "text" ? (
            <textarea
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              value={(responses[key] as string) ?? ""}
              onChange={(e) => set(key, e.target.value)}
              placeholder="Your thoughts…"
            />
          ) : (
            <div className="flex gap-2 flex-wrap">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => set(key, n)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                    responses[key] === n
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-700 disabled:opacity-50 transition-colors"
      >
        {submitting ? "Saving…" : "Submit check-in"}
      </button>
    </form>
  );
}

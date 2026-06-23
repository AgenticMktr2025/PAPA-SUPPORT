"use client";

import { useState } from "react";
import type { FamilySetupInput, WorkPattern } from "../../types/family";

const WORK_PATTERNS: { value: WorkPattern; label: string }[] = [
  { value: "full-time", label: "Full-time employed" },
  { value: "part-time", label: "Part-time" },
  { value: "freelance", label: "Freelance / self-employed" },
  { value: "on-leave", label: "On parental leave" },
  { value: "not-working", label: "Not currently working" },
];

const PRESSURE_POINT_OPTIONS = [
  "Morning routines",
  "Bedtime",
  "Meal planning",
  "School admin",
  "Childcare coordination",
  "Financial management",
  "Relationship time",
  "Personal space",
  "Extended family",
  "Work-life balance",
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Partial<FamilySetupInput>>({
    children: [],
    currentPressurePoints: [],
    householdPriorities: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update(key: keyof FamilySetupInput, value: unknown) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function togglePressurePoint(point: string) {
    const current = form.currentPressurePoints ?? [];
    update(
      "currentPressurePoints",
      current.includes(point) ? current.filter((p) => p !== point) : [...current, point]
    );
  }

  function addChild() {
    update("children", [
      ...(form.children ?? []),
      { name: "", dateOfBirth: "" },
    ]);
  }

  function updateChild(
    index: number,
    field: "name" | "dateOfBirth",
    value: string
  ) {
    const kids = [...(form.children ?? [])];
    kids[index] = { ...kids[index], [field]: value };
    update("children", kids);
  }

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/family", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(await res.text());
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const steps = [
    {
      title: "Your family",
      content: (
        <div className="space-y-4">
          <Input
            label="Family name"
            value={form.familyName ?? ""}
            onChange={(v) => update("familyName", v)}
            placeholder="e.g. The Marchant family"
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Partner 1 name"
              value={form.partner1Name ?? ""}
              onChange={(v) => update("partner1Name", v)}
            />
            <Input
              label="Partner 1 email"
              type="email"
              value={form.partner1Email ?? ""}
              onChange={(v) => update("partner1Email", v)}
            />
          </div>
          <Select
            label="Partner 1 work pattern"
            options={WORK_PATTERNS}
            value={form.partner1WorkPattern ?? ""}
            onChange={(v) => update("partner1WorkPattern", v as WorkPattern)}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Partner 2 name"
              value={form.partner2Name ?? ""}
              onChange={(v) => update("partner2Name", v)}
            />
            <Input
              label="Partner 2 email"
              type="email"
              value={form.partner2Email ?? ""}
              onChange={(v) => update("partner2Email", v)}
            />
          </div>
          <Select
            label="Partner 2 work pattern"
            options={WORK_PATTERNS}
            value={form.partner2WorkPattern ?? ""}
            onChange={(v) => update("partner2WorkPattern", v as WorkPattern)}
          />
        </div>
      ),
    },
    {
      title: "Your children",
      content: (
        <div className="space-y-4">
          {(form.children ?? []).map((child, i) => (
            <div key={i} className="grid grid-cols-2 gap-3 p-4 bg-gray-50 rounded-lg">
              <Input
                label={`Child ${i + 1} name`}
                value={child.name}
                onChange={(v) => updateChild(i, "name", v)}
              />
              <Input
                label="Date of birth"
                type="date"
                value={child.dateOfBirth}
                onChange={(v) => updateChild(i, "dateOfBirth", v)}
              />
            </div>
          ))}
          <button
            type="button"
            onClick={addChild}
            className="text-sm px-4 py-2 border border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-gray-400 hover:text-gray-700 w-full"
          >
            + Add a child
          </button>
        </div>
      ),
    },
    {
      title: "Pressure points",
      content: (
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Where does family life feel most stretched right now? Select all that apply.
          </p>
          <div className="flex flex-wrap gap-2">
            {PRESSURE_POINT_OPTIONS.map((point) => {
              const selected = (form.currentPressurePoints ?? []).includes(point);
              return (
                <button
                  key={point}
                  type="button"
                  onClick={() => togglePressurePoint(point)}
                  className={`text-sm px-3 py-1.5 rounded-full font-medium transition-colors ${
                    selected
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {point}
                </button>
              );
            })}
          </div>
        </div>
      ),
    },
  ];

  const current = steps[step];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
        {/* Progress */}
        <div className="flex gap-2 mb-6">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full ${i <= step ? "bg-gray-900" : "bg-gray-200"}`}
            />
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-xl font-bold text-gray-900 mb-1">
            {current.title}
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            Step {step + 1} of {steps.length}
          </p>

          {current.content}

          {error && (
            <p className="mt-4 text-sm text-red-600">{error}</p>
          )}

          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-50"
              >
                Back
              </button>
            )}
            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="flex-1 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-700"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-700 disabled:opacity-50"
              >
                {loading ? "Setting up…" : "Set up Family OS"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

function Select({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

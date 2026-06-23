"use client";

interface Props {
  conceptionOwned: boolean;
  planningOwned: boolean;
  executionOwned: boolean;
  onChange: (
    field: "conceptionOwned" | "planningOwned" | "executionOwned",
    value: boolean
  ) => void;
}

const CPE_FIELDS = [
  {
    key: "conceptionOwned" as const,
    label: "Conception",
    description: "Recognising the task exists",
  },
  {
    key: "planningOwned" as const,
    label: "Planning",
    description: "Determining what needs to happen",
  },
  {
    key: "executionOwned" as const,
    label: "Execution",
    description: "Completing the task",
  },
];

export function CPEToggleGroup({ conceptionOwned, planningOwned, executionOwned, onChange }: Props) {
  const values = { conceptionOwned, planningOwned, executionOwned };

  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-2">
        CPE ownership
      </label>
      <div className="grid grid-cols-3 gap-2">
        {CPE_FIELDS.map(({ key, label, description }) => {
          const owned = values[key];
          return (
            <button
              key={key}
              onClick={() => onChange(key, !owned)}
              className={`rounded-lg p-3 text-left border transition-colors ${
                owned
                  ? "bg-green-50 border-green-300 text-green-900"
                  : "bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  owned ? "bg-green-500 border-green-500" : "border-gray-300"
                }`}>
                  {owned && (
                    <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 12 12">
                      <path d="M10 3L5 8.5 2 5.5l-1 1 4 4 6-7-1-1z" />
                    </svg>
                  )}
                </span>
                <span className="text-xs font-semibold">{label}</span>
              </div>
              <p className="text-xs leading-tight opacity-70">{description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

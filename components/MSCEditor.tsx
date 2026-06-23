"use client";

import { useState } from "react";

interface Props {
  msc: string;
  placeholder?: string;
  onSave: (msc: string) => Promise<void>;
}

export function MSCEditor({ msc, placeholder, onSave }: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(msc);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    try {
      await onSave(value);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-medium text-gray-600">
          Minimum Standard of Care
        </label>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="text-xs text-blue-600 hover:text-blue-800"
          >
            {msc ? "Edit" : "Add standard"}
          </button>
        )}
      </div>

      {editing ? (
        <div className="space-y-2">
          <textarea
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="text-xs px-3 py-1.5 bg-gray-900 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50"
            >
              {saving ? "Saving…" : "Save"}
            </button>
            <button
              onClick={() => {
                setValue(msc);
                setEditing(false);
              }}
              className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className={`text-sm rounded-lg px-3 py-2 ${msc ? "bg-blue-50 text-blue-900" : "bg-gray-50 text-gray-400 italic"}`}>
          {msc || (placeholder ?? "No standard set yet")}
        </p>
      )}
    </div>
  );
}

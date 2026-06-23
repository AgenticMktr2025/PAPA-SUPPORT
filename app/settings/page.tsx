"use client";

import { useEffect, useState } from "react";
import type { Family, FamilyMember, Child } from "../../types/family";

export default function SettingsPage() {
  const [family, setFamily] = useState<Family | null>(null);
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/family").then((r) => r.json()),
      fetch("/api/family/members").then((r) => r.json()),
      fetch("/api/family/children").then((r) => r.json()),
    ]).then(([f, m, c]) => {
      setFamily(f);
      setMembers(m);
      setChildren(c);
      setLoading(false);
    });
  }, []);

  if (loading) return <PageShell><p className="text-sm text-gray-400">Loading…</p></PageShell>;

  return (
    <PageShell>
      {/* Family */}
      <Section title="Family">
        <Field label="Family name" value={family?.name ?? "—"} />
      </Section>

      {/* Partners */}
      <Section title="Partners">
        <div className="grid sm:grid-cols-2 gap-4">
          {members.map((m) => (
            <div key={m.id} className="bg-gray-50 rounded-xl p-4 space-y-1">
              <p className="font-semibold text-gray-900 text-sm">{m.name}</p>
              <p className="text-xs text-gray-500 capitalize">{m.role.replace("_", " ")}</p>
              {m.email && <p className="text-xs text-gray-400">{m.email}</p>}
              {m.workPattern && (
                <p className="text-xs text-gray-400 capitalize">{m.workPattern.replace("-", " ")}</p>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Children */}
      {children.length > 0 && (
        <Section title="Children">
          <div className="grid sm:grid-cols-2 gap-4">
            {children.map((c) => (
              <div key={c.id} className="bg-gray-50 rounded-xl p-4 space-y-1">
                <p className="font-semibold text-gray-900 text-sm">{c.name ?? "Unnamed"}</p>
                {c.dateOfBirth && (
                  <p className="text-xs text-gray-400">Born {c.dateOfBirth}</p>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* About */}
      <Section title="About Family OS">
        <div className="text-sm text-gray-600 space-y-2">
          <p>
            Fathercraft Family OS is a Fair Play-inspired system for helping couples share household and parenting responsibilities with clarity and intention.
          </p>
          <p>
            Each responsibility is held as a card with a defined owner, a Minimum Standard of Care, and full CPE (Conception, Planning, Execution) ownership.
          </p>
          <p className="text-xs text-gray-400 mt-3">
            Built on the Fair Play methodology by Eve Rodsky.
          </p>
        </div>
      </Section>

      {/* Database notice */}
      <Section title="Database">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
          <p className="font-medium mb-1">Running in demo mode</p>
          <p>
            Data is held in memory and resets on server restart. Connect Supabase via the Lovable integration to enable persistent storage.
          </p>
        </div>
      </Section>
    </PageShell>
  );
}

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Your family configuration.</p>
      </div>
      {children}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
        {title}
      </h2>
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        {children}
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-gray-500 mb-0.5">{label}</p>
      <p className="text-sm font-medium text-gray-900">{value}</p>
    </div>
  );
}

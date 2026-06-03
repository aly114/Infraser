"use client";

import { useState } from "react";
import type { Resource, ResourceType } from "@/lib/content";
import { RESOURCE_SECTIONS } from "@/lib/content";
import { ResourceCard } from "./ResourceCard";

type Filter = "all" | ResourceType;

const TABS: { value: Filter; label: string }[] = [
  { value: "all", label: "Toate" },
  ...RESOURCE_SECTIONS.map((s) => ({ value: s.type as Filter, label: s.label })),
];

export function Catalogue({ resources }: { resources: Resource[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? resources : resources.filter((r) => r.type === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const active = tab.value === filter;
          return (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? "bg-signal-400 text-asphalt-950"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((r) => (
          <ResourceCard key={r.slug} resource={r} />
        ))}
      </div>
    </div>
  );
}

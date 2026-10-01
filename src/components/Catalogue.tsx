"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Resource } from "@/lib/content";
import { RESOURCE_SECTIONS, materialsLabel } from "@/lib/content";
import {
  ALL,
  type CatalogueFilter,
  catalogueHref,
  filterResources,
  parseFilter,
} from "@/lib/catalogue";
import { ResourceCard } from "./ResourceCard";

/**
 * Filterable catalogue. The filter lives in the URL, so reading it needs a
 * Suspense boundary; the prerendered HTML shows the unfiltered list.
 */
export function Catalogue({ resources }: { resources: Resource[] }) {
  return (
    <Suspense fallback={<CatalogueView resources={resources} filter={ALL} />}>
      <UrlCatalogue resources={resources} />
    </Suspense>
  );
}

function UrlCatalogue({ resources }: { resources: Resource[] }) {
  const router = useRouter();
  const filter = parseFilter(useSearchParams());
  return (
    <CatalogueView
      resources={resources}
      filter={filter}
      onChange={(next) => router.replace(catalogueHref(next), { scroll: false })}
    />
  );
}

type Option<V> = { value: V; label: string; count: number };

function CatalogueView({
  resources,
  filter,
  onChange,
}: {
  resources: Resource[];
  filter: CatalogueFilter;
  onChange?: (filter: CatalogueFilter) => void;
}) {
  const visible = filterResources(resources, filter);
  const countWith = (patch: Partial<CatalogueFilter>) =>
    filterResources(resources, { ...filter, ...patch }).length;

  const typeOptions: Option<CatalogueFilter["type"]>[] = [
    { value: "all", label: "Toate", count: countWith({ type: "all" }) },
    ...RESOURCE_SECTIONS.map((s) => ({ value: s.type, label: s.label, count: countWith({ type: s.type }) })),
  ];
  const tierOptions: Option<CatalogueFilter["tier"]>[] = [
    { value: "all", label: "Toate", count: countWith({ tier: "all" }) },
    { value: "free", label: "Gratuite", count: countWith({ tier: "free" }) },
    { value: "premium", label: "Premium", count: countWith({ tier: "premium" }) },
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-rule py-6 lg:flex-row lg:items-center lg:justify-between">
        <FilterGroup
          label="Tip"
          options={typeOptions}
          value={filter.type}
          onSelect={(type) => onChange?.({ ...filter, type })}
        />
        <FilterGroup
          label="Acces"
          options={tierOptions}
          value={filter.tier}
          onSelect={(tier) => onChange?.({ ...filter, tier })}
        />
      </div>

      <p aria-live="polite" className="mt-6 font-mono text-xs uppercase tracking-wider text-ink-3">
        {materialsLabel(visible.length)}
      </p>

      {visible.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((r) => (
            <ResourceCard key={r.slug} resource={r} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-[4px] border border-dashed border-rule-strong px-6 py-14 text-center">
          <p className="font-display text-2xl font-semibold">Niciun material pentru filtrele alese.</p>
          <button
            type="button"
            onClick={() => onChange?.(ALL)}
            className="mt-4 font-semibold underline decoration-signal decoration-[3px] underline-offset-4"
          >
            Arată toate materialele
          </button>
        </div>
      )}
    </div>
  );
}

function FilterGroup<V extends string>({
  label,
  options,
  value,
  onSelect,
}: {
  label: string;
  options: Option<V>[];
  value: V;
  onSelect: (value: V) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="w-14 font-mono text-xs uppercase tracking-wider text-ink-3">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(o.value)}
              className={`inline-flex items-center gap-2 rounded-[4px] border px-3.5 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-rule-strong text-ink-2 hover:border-ink hover:text-ink"
              }`}
            >
              {o.label}
              <span className={`font-mono text-[11px] ${active ? "text-paper/70" : "text-ink-3"}`}>{o.count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import Link from "next/link";
import type { Resource } from "@/lib/content";
import { getSection, resourceCode } from "@/lib/content";
import { ArrowIcon, ClockIcon, TypeSign } from "./icons";
import { LevelMeter, TierBadge } from "./ui";

/** Catalogue card, laid out like a small technical data sheet. */
export function ResourceCard({ resource }: { resource: Resource }) {
  const section = getSection(resource.type);

  return (
    <Link
      href={`/r/${resource.slug}`}
      className="group flex h-full flex-col rounded-[4px] border border-rule bg-paper-raised transition-[border-color,box-shadow] hover:border-ink hover:shadow-[4px_4px_0_0_var(--ink)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-rule px-5 py-3">
        <span className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-ink-3">
          <TypeSign type={resource.type} className="h-6 w-6" />
          <span>
            <span className="text-ink">{resourceCode(resource)}</span> · {section.singular}
          </span>
        </span>
        <TierBadge tier={resource.tier} />
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight">
          {resource.title}
        </h3>
        <p className="mt-2 flex-1 leading-relaxed text-ink-2">{resource.summary}</p>

        <div className="mt-5 flex items-center justify-between gap-3 font-mono text-xs text-ink-3">
          <span className="flex items-center gap-4">
            <LevelMeter level={resource.level} />
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="h-3.5 w-3.5" />
              {resource.duration}
            </span>
          </span>
          <ArrowIcon className="h-5 w-5 text-ink transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

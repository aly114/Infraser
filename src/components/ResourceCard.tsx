import Link from "next/link";
import type { Resource } from "@/lib/content";
import { isLocked } from "@/lib/access";
import { TYPE_ICON, LockIcon } from "./icons";

export function ResourceCard({ resource }: { resource: Resource }) {
  const Icon = TYPE_ICON[resource.type];
  const locked = isLocked(resource.tier, false);

  return (
    <Link
      href={`/r/${resource.slug}`}
      className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-asphalt-900 p-5 transition hover:-translate-y-0.5 hover:border-signal-400/50 hover:bg-asphalt-800"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-signal-400">
          <Icon className="h-5 w-5" />
        </span>
        {locked ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-signal-400/10 px-2.5 py-1 text-xs font-medium text-signal-400">
            <LockIcon className="h-3.5 w-3.5" /> Premium
          </span>
        ) : (
          <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
            Gratuit
          </span>
        )}
      </div>

      <h3 className="text-base font-semibold text-white group-hover:text-signal-400">
        {resource.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{resource.summary}</p>

      <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
        <span>{resource.level}</span>
        <span className="h-1 w-1 rounded-full bg-slate-600" />
        <span>{resource.duration}</span>
      </div>
    </Link>
  );
}

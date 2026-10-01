import type { AccessTier, Resource } from "@/lib/content";
import { LEVELS } from "@/lib/content";
import { LockIcon } from "./icons";

export const button = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-[4px] bg-signal px-5 py-3 font-semibold text-on-signal transition-colors hover:bg-signal-strong",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-[4px] border border-ink px-5 py-3 font-semibold text-ink transition-colors hover:bg-ink hover:text-paper",
};

/** Small monospace label, like the annotations on a drawing. */
export function Kicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-3 ${className}`}>
      <span className="h-2 w-2 shrink-0 bg-signal" aria-hidden />
      {children}
    </p>
  );
}

/** Numbered section heading: "02 — Traseu" over a large title. */
export function SectionHeading({
  index,
  kicker,
  title,
  children,
  action,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 border-t border-ink pt-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Kicker>
          {index} — {kicker}
        </Kicker>
        <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
          {title}
        </h2>
        {children && <p className="mt-4 text-lg leading-relaxed text-ink-2">{children}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Top of an inner page: kicker, big title, optional lead. */
export function PageHeader({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6">
        <Kicker>{kicker}</Kicker>
        <h1 className="mt-5 font-display text-5xl font-bold leading-none tracking-tight sm:text-7xl">
          {title}
        </h1>
        {children && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{children}</p>}
      </div>
    </div>
  );
}

export function TierBadge({ tier }: { tier: AccessTier }) {
  if (tier === "premium") {
    return (
      <span className="inline-flex items-center gap-1 rounded-[3px] bg-signal px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-on-signal">
        <LockIcon className="h-3 w-3" />
        Premium
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-[3px] bg-free-tint px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-free ring-1 ring-free/40 ring-inset">
      Gratuit
    </span>
  );
}

/** Three-bar difficulty meter with the level spelled out. */
export function LevelMeter({ level }: { level: Resource["level"] }) {
  const filled = LEVELS.indexOf(level) + 1;
  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex items-end gap-[3px]" aria-hidden>
        {LEVELS.map((l, i) => (
          <span
            key={l}
            className={`w-[5px] ${i < filled ? "bg-ink" : "bg-rule-strong"}`}
            style={{ height: 6 + i * 4 }}
          />
        ))}
      </span>
      {level}
    </span>
  );
}

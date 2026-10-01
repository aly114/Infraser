import type { ResourceType } from "@/lib/content";

type IconProps = { className?: string };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function LockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="1.5" />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

/**
 * Each resource type is drawn as the road sign it resembles: courses are an
 * information sign, tips a warning triangle, normatives a mandatory sign.
 */
export function TypeSign({ type, className }: IconProps & { type: ResourceType }) {
  if (type === "course") {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden>
        <rect x="3" y="3" width="42" height="42" rx="5" fill="#0b4ea2" />
        <rect x="5.5" y="5.5" width="37" height="37" rx="3" fill="none" stroke="#fff" strokeWidth="1.5" />
        <path
          d="M12 15.5c4-1.6 8-1.3 12 1.3 4-2.6 8-2.9 12-1.3v17c-4-1.6-8-1.3-12 1.3-4-2.6-8-2.9-12-1.3Z"
          fill="#fff"
        />
        <path d="M24 16.8v17" stroke="#0b4ea2" strokeWidth="1.6" />
      </svg>
    );
  }
  if (type === "tip") {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden>
        <path d="M24 4.5 45 41.5H3Z" fill="#c8102e" stroke="#c8102e" strokeWidth="3" strokeLinejoin="round" />
        <path d="M24 14.5 37 37.5H11Z" fill="#fff" />
        <rect x="22.6" y="20" width="2.8" height="10" rx="1.4" fill="#16181c" />
        <circle cx="24" cy="33.4" r="1.7" fill="#16181c" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="24" r="21" fill="#0b4ea2" />
      <circle cx="24" cy="24" r="18.5" fill="none" stroke="#fff" strokeWidth="1.5" />
      <text
        x="24"
        y="32"
        textAnchor="middle"
        fontSize="23"
        fontWeight="700"
        fill="#fff"
        style={{ fontFamily: "var(--font-display)" }}
      >
        §
      </text>
    </svg>
  );
}

/** "No entry for vehicles" — used on the 404 page. */
export function ClosedRoadSign({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="24" r="21" fill="#fff" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}

/** Abstract highway-in-perspective illustration used in the hero. */
export function RoadGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 420" className={className} role="img" aria-label="Autostradă în perspectivă">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16233b" />
          <stop offset="1" stopColor="#0d1320" />
        </linearGradient>
        <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3650" />
          <stop offset="1" stopColor="#1b2435" />
        </linearGradient>
        <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fbbf24" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="520" height="420" rx="24" fill="url(#sky)" />
      <circle cx="260" cy="150" r="130" fill="url(#sun)" />

      {/* hills */}
      <path d="M0 200 C120 160 180 190 260 185 C340 180 410 160 520 198 V230 H0 Z" fill="#101a2c" opacity="0.7" />

      {/* road surface */}
      <path d="M196 420 L246 168 H274 L324 420 Z" fill="url(#road)" />
      {/* edge lines */}
      <path d="M196 420 L246 168" stroke="#3b4a68" strokeWidth="2" />
      <path d="M324 420 L274 168" stroke="#3b4a68" strokeWidth="2" />

      {/* dashed center line, narrowing toward horizon */}
      <g fill="#fbbf24">
        <path d="M258 176 h4 l1 9 h-6 Z" />
        <path d="M256 200 h8 l1.5 14 h-11 Z" />
        <path d="M253 232 h14 l2 20 h-18 Z" />
        <path d="M249 268 h22 l2.5 30 h-27 Z" />
        <path d="M243 318 h34 l3.5 44 h-41 Z" />
      </g>

      {/* roadside sign */}
      <g>
        <rect x="356" y="150" width="3" height="60" fill="#3b4a68" />
        <rect x="332" y="132" width="48" height="34" rx="6" fill="#0d1320" stroke="#fbbf24" strokeWidth="2.5" />
        <path d="M356 140 l10 13 h-7 v9 h-6 v-9 h-7 Z" fill="#fbbf24" />
      </g>
    </svg>
  );
}

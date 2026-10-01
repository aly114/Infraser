/**
 * Hero illustration: a typical road cross-section drawn like a drafting sheet,
 * with numbered layer callouts, a legend and a title block. Not to scale; the
 * thicknesses in the legend are indicative.
 */

const AXIS = 270;
/** Road surface height at x: 2.5% crossfall each side of the axis (exaggerated). */
const surface = (x: number) => 96 + (6 * Math.abs(x - AXIS)) / 160;

/** A pavement layer `top`–`bottom` units below the surface, spanning `left`–`right`. */
function layer(left: number, right: number, top: number, bottom: number) {
  return [
    [left, surface(left) + top],
    [AXIS, surface(AXIS) + top],
    [right, surface(right) + top],
    [right, surface(right) + bottom],
    [AXIS, surface(AXIS) + bottom],
    [left, surface(left) + bottom],
  ]
    .map(([x, y]) => `${x},${y.toFixed(1)}`)
    .join(" ");
}

const LAYERS = [
  { name: "Strat de uzură", detail: "~4 cm, mixtură asfaltică", fill: "var(--cs-1)", shape: layer(110, 430, 0, 12), target: [400, 6] },
  { name: "Strat de legătură", detail: "~5–6 cm, mixtură asfaltică", fill: "var(--cs-2)", shape: layer(106, 434, 12, 26), target: [412, 19] },
  { name: "Strat de bază", detail: "~8–10 cm, mixtură de bază", fill: "var(--cs-3)", shape: layer(100, 440, 26, 44), target: [424, 35] },
  { name: "Fundație", detail: "piatră spartă / balast", fill: "url(#cs-stone)", shape: layer(90, 450, 44, 74), target: [436, 59] },
  { name: "Strat de formă", detail: "îmbunătățirea patului", fill: "url(#cs-form)", shape: layer(78, 462, 74, 98), target: [448, 86] },
] as const;

const CALLOUT_X = 574;
const CALLOUT_Y = [100, 126, 152, 178, 204, 230];

export function CrossSection({ className = "" }: { className?: string }) {
  const targets: [number, number][] = [
    ...LAYERS.map(({ target: [x, depth] }) => [x, surface(x) + depth] as [number, number]),
    [492, 200], // the embankment itself
  ];

  return (
    <figure className={`rounded-[4px] border border-ink bg-paper-raised ${className}`}>
      <div className="drafting-grid p-3 sm:p-5">
        <svg
          viewBox="0 22 600 242"
          className="h-auto w-full"
          role="img"
          aria-label="Secțiune transversală tip printr-un drum: straturile structurii rutiere așezate pe terasament."
        >
          <defs>
            <pattern id="cs-stone" width="12" height="10" patternUnits="userSpaceOnUse">
              <rect width="12" height="10" style={{ fill: "var(--cs-4)" }} />
              <circle cx="3" cy="3" r="1.3" style={{ fill: "var(--cs-mark)" }} />
              <circle cx="9" cy="7.5" r="1" style={{ fill: "var(--cs-mark)" }} />
            </pattern>
            <pattern id="cs-form" width="16" height="12" patternUnits="userSpaceOnUse">
              <rect width="16" height="12" style={{ fill: "var(--cs-5)" }} />
              <circle cx="4" cy="4" r="0.9" style={{ fill: "var(--cs-mark)" }} />
              <circle cx="12" cy="9" r="0.9" style={{ fill: "var(--cs-mark)" }} />
            </pattern>
            <pattern id="cs-fill" width="14" height="14" patternUnits="userSpaceOnUse">
              <rect width="14" height="14" style={{ fill: "var(--cs-fill)" }} />
              <path d="M2 12 l4 -4" style={{ stroke: "var(--cs-mark)" }} strokeWidth="0.8" />
            </pattern>
            <pattern id="cs-ground" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0 V8" style={{ stroke: "var(--cs-mark)" }} strokeWidth="1.2" />
            </pattern>
          </defs>

          {/* natural ground */}
          <rect x="0" y="236" width="600" height="24" fill="url(#cs-ground)" />
          <path d="M0 236 H600" style={{ stroke: "var(--ink)" }} strokeWidth="1.2" />

          {/* embankment with shoulders and side slopes */}
          <polygon
            points="20,236 70,106 110,102 270,96 430,102 470,106 520,236"
            fill="url(#cs-fill)"
            style={{ stroke: "var(--ink)" }}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* pavement layers */}
          {LAYERS.map((l) => (
            <polygon key={l.name} points={l.shape} style={{ fill: l.fill, stroke: "var(--ink)" }} strokeWidth="0.6" />
          ))}

          {/* centre-line marking */}
          <rect x="264" y="94.6" width="12" height="2.4" style={{ fill: "var(--signal)" }} />

          {/* axis */}
          <path d="M270 42 V256" style={{ stroke: "var(--ink-3)" }} strokeWidth="1" strokeDasharray="10 4 2 4" />
          <text x="270" y="36" textAnchor="middle" className="fill-ink-3 font-mono" fontSize="13">
            AX
          </text>

          {/* carriageway width */}
          <g style={{ stroke: "var(--ink)" }} strokeWidth="1">
            <path d="M110 56 V99 M430 56 V99" strokeDasharray="2 3" style={{ stroke: "var(--ink-3)" }} />
            <path d="M110 64 H430" />
            <path d="M105 69 L115 59 M425 69 L435 59" strokeWidth="1.4" />
          </g>
          <rect x="230" y="49" width="80" height="19" style={{ fill: "var(--paper-raised)" }} />
          <text x="270" y="63" textAnchor="middle" className="fill-ink font-mono" fontSize="14.5" fontWeight="500">
            7,00 m
          </text>

          {/* crossfall */}
          <text x="226" y="87" textAnchor="end" className="fill-ink-3 font-mono" fontSize="12.5">
            ← 2,5%
          </text>
          <text x="314" y="87" className="fill-ink-3 font-mono" fontSize="12.5">
            2,5% →
          </text>

          {/* numbered callouts */}
          {targets.map(([x, y], i) => (
            <g key={i}>
              <path
                d={`M${x} ${y.toFixed(1)} H540 L${CALLOUT_X - 12} ${CALLOUT_Y[i]}`}
                fill="none"
                style={{ stroke: "var(--ink)" }}
                strokeWidth="0.9"
              />
              <circle cx={x} cy={y} r="2.4" style={{ fill: "var(--ink)" }} />
              <circle
                cx={CALLOUT_X}
                cy={CALLOUT_Y[i]}
                r="12"
                style={{ fill: "var(--paper-raised)", stroke: "var(--ink)" }}
                strokeWidth="1.2"
              />
              <text
                x={CALLOUT_X}
                y={CALLOUT_Y[i] + 4.5}
                textAnchor="middle"
                className="fill-ink font-mono"
                fontSize="13"
                fontWeight="500"
              >
                {i + 1}
              </text>
            </g>
          ))}
        </svg>

        <ol className="mt-4 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
          {[...LAYERS, { name: "Terasament (rambleu)", detail: "corpul drumului" }].map((l, i) => (
            <li key={l.name} className="flex items-baseline gap-2.5">
              <span className="font-mono text-xs text-ink-3">{i + 1}</span>
              <span>
                <span className="font-semibold">{l.name}</span>{" "}
                <span className="text-ink-3">· {l.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* title block, as on a drawing sheet */}
      <figcaption className="grid grid-cols-[auto_1fr_auto] border-t border-ink font-mono text-[11px] uppercase tracking-wider">
        <span className="border-r border-ink px-3 py-2">
          <span className="block text-ink-3">Planșa</span>
          01
        </span>
        <span className="px-3 py-2">
          <span className="block text-ink-3">Titlu</span>
          Secțiune transversală tip
        </span>
        <span className="border-l border-ink px-3 py-2">
          <span className="block text-ink-3">Scara</span>
          Fără scară
        </span>
      </figcaption>
    </figure>
  );
}

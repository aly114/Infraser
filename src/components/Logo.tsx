/** Road in perspective with the yellow centre line. Fixed colours: it is a mark. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect x="0.5" y="0.5" width="31" height="31" rx="5" fill="#1b1e23" stroke="#434852" />
      <path d="M8.5 28 L14.6 5 h2.8 L23.5 28 Z" fill="#323740" />
      <path d="M16 7.5v2.5M16 13v3.5M16 20v5.5" stroke="#ffc20e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

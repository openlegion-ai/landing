/**
 * One drawn icon grammar for the site: 16-unit grid, 1.6 stroke, round caps.
 */
type P = { className?: string };
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const IconArrow = ({ className = "arrow size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export const IconCheck = ({ className = "size-3" }: P) => (
  <svg viewBox="0 0 12 12" className={className} {...base} strokeWidth={2}>
    <path d="M2.5 6.5 5 9l4.5-5.5" />
  </svg>
);

export const IconPlus = ({ className = "faq-plus size-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <path d="M8 3v10M3 8h10" />
  </svg>
);

export const IconLock = ({ className = "size-3.5" }: P) => (
  <svg viewBox="0 0 16 16" className={className} {...base}>
    <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
    <path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7" />
  </svg>
);

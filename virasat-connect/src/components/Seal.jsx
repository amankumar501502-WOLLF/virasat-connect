// The carved "seal" motif — Virasat Connect's signature element.
// Used as the brand mark and as a stamp on verified reports.
export default function Seal({ size = 34, color = "#e0932f" }) {
  return (
    <span className="seal" aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="30" stroke={color} strokeWidth="2.5" />
        <circle cx="32" cy="32" r="24" stroke={color} strokeWidth="1" strokeDasharray="2 3" />
        <path
          d="M32 16 L38 27 L50 29 L41 37 L43 49 L32 43 L21 49 L23 37 L14 29 L26 27 Z"
          fill={color}
        />
      </svg>
    </span>
  );
}

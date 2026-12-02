import { useId } from "react";

/**
 * PS emblem: the initials in a ring that runs from aqua to azure,
 * with a small coral diamond at its base.
 */
export default function Logo({ className = "h-10 w-10" }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ring = `ps-ring-${uid}`;

  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="PS monogram">
      <defs>
        <linearGradient id={ring} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="1" stopColor="#4d8dff" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="none" stroke={`url(#${ring})`} strokeWidth="1.6" />
      <circle cx="24" cy="24" r="17.2" fill="none" stroke={`url(#${ring})`} strokeOpacity="0.35" strokeWidth="0.8" />
      <text
        x="24"
        y="30.4"
        textAnchor="middle"
        fill="#eef4ff"
        style={{ font: "600 19px 'Cormorant Garamond', Georgia, serif", letterSpacing: "0.5px" }}
      >
        PS
      </text>
      <path d="M24 47.6l2.6-2.6-2.6-2.6-2.6 2.6z" fill="#ff8a73" />
    </svg>
  );
}

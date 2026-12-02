/** Small shared decorative pieces. */

export function Diamond({ className = "h-1.5 w-1.5" }: { className?: string }) {
  return (
    <span
      className={`inline-block shrink-0 rotate-45 bg-aqua ${className}`}
      aria-hidden="true"
    />
  );
}

/** Line — diamond — line. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <span />
    </div>
  );
}

/** Sits on a section's bottom edge: a small aqua diamond centred on the hairline. */
export function Seam() {
  return <Diamond className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2" />;
}

/** A short aqua rule that fades out to the right. */
export function ShortRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <Diamond />
      <span className="block h-px w-40 bg-gradient-to-r from-aqua/70 to-transparent" />
    </div>
  );
}

export function ArrowUpRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

/** Plus that turns into a minus. Colour follows the parent's `group`. */
export function PlusIcon({ open }: { open: boolean }) {
  const idle = "bg-snow/60 group-hover:bg-aqua";
  return (
    <span className="relative block h-3.5 w-3.5" aria-hidden="true">
      <span
        className={`absolute left-0 top-1/2 h-px w-full -translate-y-1/2 transition-colors duration-300 ${
          open ? "bg-aqua" : idle
        }`}
      />
      <span
        className={`absolute left-1/2 top-0 h-full w-px -translate-x-1/2 transition-all duration-300 ${
          open ? "rotate-90 bg-aqua opacity-0" : idle
        }`}
      />
    </span>
  );
}

const PETALS = Array.from({ length: 18 }, (_, i) => i * 10);

/** Engraved rosette — the fine-line "security print" motif used as a watermark. */
export function Rosette({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.6"
      aria-hidden="true"
    >
      <circle cx="300" cy="300" r="292" />
      <circle cx="300" cy="300" r="238" strokeDasharray="2 7" />
      {PETALS.map((a) => (
        <ellipse key={`a${a}`} cx="300" cy="300" rx="288" ry="98" transform={`rotate(${a} 300 300)`} opacity="0.55" />
      ))}
      {PETALS.map((a) => (
        <ellipse key={`b${a}`} cx="300" cy="300" rx="192" ry="54" transform={`rotate(${a + 5} 300 300)`} opacity="0.4" />
      ))}
    </svg>
  );
}

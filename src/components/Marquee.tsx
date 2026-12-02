import { Diamond } from "./Bits";

interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
}

/** Slow serif ticker. Pauses on hover. */
export default function Marquee({ items, reverse = false, className = "" }: MarqueeProps) {
  const row = (key: string, hidden: boolean) => (
    <div key={key} className="flex w-max items-center" aria-hidden={hidden}>
      {items.map((item) => (
        <span key={`${key}-${item}`} className="flex items-center">
          <span className="whitespace-nowrap px-9 font-display text-2xl italic text-snow/80 md:text-[28px]">
            {item}
          </span>
          <Diamond className="h-1.5 w-1.5" />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee overflow-hidden border-y border-[var(--line)] bg-deep/60 py-5 ${className}`}>
      <div className={`marquee-track flex w-max ${reverse ? "reverse" : ""}`}>
        {row("a", false)}
        {row("b", true)}
      </div>
    </div>
  );
}

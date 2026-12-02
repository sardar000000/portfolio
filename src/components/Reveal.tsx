import type { CSSProperties, ReactNode } from "react";
import { useInView } from "../hooks";
import { Diamond } from "./Bits";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/** Fade + rise on scroll into view. */
export function Reveal({ children, delay = 0, y = 30, className = "" }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  const style: CSSProperties = {
    transitionDelay: `${delay}ms`,
    ["--reveal-y" as string]: `${y}px`,
  };
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

interface MaskTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/** Line-mask reveal — content slides up from behind a clipping mask. */
export function MaskText({ children, delay = 0, className = "" }: MaskTextProps) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  return (
    <span ref={ref} className={`mask ${inView ? "is-visible" : ""} ${className}`}>
      <span className="mask-inner" style={{ transitionDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

/** Section label: "( IV ) ◆ LABEL" */
export function Kicker({ num, label, className = "" }: { num: string; label: string; className?: string }) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.32em] text-mist ${className}`}
    >
      <span className="text-aqua">( {num} )</span>
      <Diamond className="h-1 w-1" />
      <span>{label}</span>
    </p>
  );
}

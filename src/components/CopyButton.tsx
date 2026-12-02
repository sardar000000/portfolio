import { useEffect, useRef, useState } from "react";

type CopyState = "idle" | "copied" | "failed";

/** Copies text to the clipboard; resolves to false if the browser refuses. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path below */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

interface Props {
  text: string;
  label?: string;
  className?: string;
}

/** Small mono button that copies `text` and confirms it for a moment. */
export default function CopyButton({ text, label = "Copy", className = "" }: Props) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyText(text);
    setState(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  };

  const shown = state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy" : label;

  return (
    <button
      type="button"
      onClick={onCopy}
      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-300 active:scale-95 ${
        state === "copied"
          ? "border-aqua/70 text-aqua"
          : state === "failed"
            ? "border-aqua/70 text-aqua"
            : "border-[var(--line-strong)] text-mist hover:border-aqua hover:text-aqua"
      } ${className}`}
    >
      {state === "copied" && (
        <svg
          viewBox="0 0 24 24"
          className="h-3 w-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      )}
      <span aria-live="polite">{shown}</span>
    </button>
  );
}

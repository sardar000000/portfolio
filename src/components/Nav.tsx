import { useEffect, useRef, useState } from "react";
import { profile } from "../data";
import Logo from "./Logo";

const LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const bar = useRef<HTMLDivElement | null>(null);

  // reading progress
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? y / max : 0;
        if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // highlight the section currently being read
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ids = LINKS.map((l) => l.href.slice(1));
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const visible = new Map<string, boolean>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        const current = ids.find((id) => visible.get(id));
        setActive(current ?? "");
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <div
        ref={bar}
        className="fixed left-0 top-0 z-[70] h-px w-full origin-left"
        style={{
          transform: "scaleX(0)",
          background: "linear-gradient(90deg, #4d8dff, #5eead4)",
        }}
        aria-hidden="true"
      />

      <header
        className={`fixed inset-x-0 top-0 z-[60] border-b transition-all duration-500 ${
          scrolled ? "border-[var(--line)] bg-ink/85 backdrop-blur-md" : "border-transparent"
        }`}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 md:px-8"
          aria-label="Primary"
        >
          <a href="#top" className="group flex shrink-0 items-center gap-3">
            <Logo className="h-10 w-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" />
            <span className="hidden font-display text-[17px] uppercase tracking-[0.28em] text-snow lg:inline">
              {profile.name}
            </span>
          </a>

          <ul className="hidden items-center gap-7 md:flex lg:gap-9">
            {LINKS.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`nav-link font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                      isActive ? "is-active text-aqua" : "text-snow/80 hover:text-snow"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            className="flex shrink-0 items-center gap-2.5 border border-[var(--line-strong)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mist transition-all duration-300 hover:border-aqua hover:text-snow sm:px-4"
          >
            <span className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-aqua" />
            <span className="hidden sm:inline">Open to internships</span>
            <span className="sm:hidden">Let&apos;s talk</span>
          </a>
        </nav>
      </header>
    </>
  );
}

import { useEffect } from "react";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Field from "./components/Field";
import Projects from "./components/Projects";
import About from "./components/About";
import Education from "./components/Education";
import { Seam } from "./components/Bits";
import { Contact, Footer } from "./components/Contact";
import { tickerBottom, tickerTop } from "./data";

export default function App() {
  // soft aqua spotlight that follows the pointer across every card (.panel)
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const onMove = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const panel = target ? target.closest<HTMLElement>(".panel") : null;
      if (!panel) return;
      const r = panel.getBoundingClientRect();
      panel.style.setProperty("--mx", `${e.clientX - r.left}px`);
      panel.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-ink font-body text-snow">
      {/* night-sky backdrop: blue light at the top and a vignette that travel with the viewport */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(90% 55% at 50% 0%, rgba(77,141,255,0.16), transparent 72%), linear-gradient(180deg, transparent 58%, rgba(2,5,14,0.6) 100%)",
          }}
        />
      </div>

      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Nav />

      <main className="relative z-10">
        <Hero />
        <Marquee items={tickerTop} />

        <div className="relative">
          <Field />
          <Seam />
        </div>
        <div className="relative">
          <Projects />
          <Seam />
        </div>
        <div className="relative">
          <About />
          <Seam />
        </div>

        <Education />
        <Marquee items={tickerBottom} reverse />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

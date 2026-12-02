import { useEffect, useState } from "react";
import { contact, profile } from "../data";
import { prefersReducedMotion, useISTTime } from "../hooks";
import { ArrowUpRight, Diamond, Ornament, Rosette } from "./Bits";
import { copyText } from "./CopyButton";
import CopyButton from "./CopyButton";
import { Kicker, MaskText, Reveal } from "./Reveal";

const LABEL = "font-mono text-[10px] uppercase tracking-[0.26em] text-mist";
const SUB = "mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mist";
const CARD =
  "group flex flex-col bg-ink p-6 text-left transition-colors duration-300 hover:bg-deep";
const VALUE =
  "mt-5 font-display text-2xl font-medium leading-tight tracking-[-0.01em] text-snow transition-colors duration-300 group-hover:text-aqua md:text-3xl";
const ARROW =
  "h-4 w-4 text-aqua transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

/** A .vcf file with name, phone, email and profiles — opens in the phone's contacts app. */
function buildVCard(): string {
  const parts = profile.name.split(" ");
  const last = parts.length > 1 ? parts[parts.length - 1] : "";
  const first = parts.slice(0, -1).join(" ");
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${last};${first};;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.degree} student, ${profile.specialisationShort}`,
    `TEL;TYPE=CELL:${contact.phoneCopy}`,
    `EMAIL;TYPE=INTERNET:${contact.email}`,
    `URL:${contact.linkedin.href}`,
    `URL:${contact.github.href}`,
    "END:VCARD",
  ].join("\r\n");
}

export function Contact() {
  const time = useISTTime();
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!note) return;
    const t = window.setTimeout(() => setNote(""), 2600);
    return () => window.clearTimeout(t);
  }, [note]);

  const saveContact = () => {
    try {
      const blob = new Blob([buildVCard()], { type: "text/vcard;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Pritham-Sardar.vcf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      setNote("Contact file downloaded");
    } catch {
      setNote("Could not create the contact file");
    }
  };

  const share = async () => {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${profile.name} — portfolio`,
          text: `${profile.name} — ${profile.degree} ${profile.specialisationShort}`,
          url,
        });
        setNote("Thanks for sharing");
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        /* otherwise fall through and copy the link */
      }
    }
    const ok = await copyText(url);
    setNote(ok ? "Profile link copied" : "Could not copy the link");
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="drift absolute -bottom-64 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-aqua/[0.09] blur-[150px]" />
        <div className="drift-slow absolute -top-44 right-[-12%] h-[480px] w-[680px] rounded-full bg-azure/[0.18] blur-[150px]" />
        <Rosette className="absolute left-1/2 top-[46%] h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 text-aqua/[0.07]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-28 text-center md:px-8 md:py-40">
        <Reveal>
          <Kicker num="V" label="Contact" className="justify-center" />
        </Reveal>

        <h2 className="mt-8 font-display text-[length:clamp(3rem,10vw,8.5rem)] font-medium leading-[0.92] tracking-[-0.02em]">
          <MaskText delay={80}>Let&apos;s make</MaskText>
          <MaskText delay={220}>
            something <span className="aqua-text italic">rare</span>
            <span className="text-coral">.</span>
          </MaskText>
        </h2>

        <div className="mx-auto mt-9 max-w-xs">
          <Ornament />
        </div>

        <Reveal delay={250}>
          <p className="mx-auto mt-8 max-w-xl leading-relaxed text-mist">
            Have a project, an idea, or an internship where I can learn fast and ship faster?
            Reach me on any of these — I usually reply within a day.
          </p>
        </Reveal>

        {/* primary: email */}
        <Reveal delay={330}>
          <a
            href={`mailto:${contact.email}`}
            className="big-link group relative mt-12 inline-block break-all pb-2 font-display text-2xl font-medium tracking-[-0.01em] text-snow transition-colors duration-300 hover:text-aqua sm:text-3xl md:text-5xl"
          >
            {contact.email}
            <span className="ml-3 inline-block align-middle text-aqua transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </Reveal>

        {/* save + share */}
        <Reveal delay={380}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button type="button" onClick={saveContact} className="btn btn-aqua">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19h14" />
              </svg>
              Save contact
            </button>
            <button type="button" onClick={share} className="btn btn-ghost">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="6" cy="12" r="2.4" />
                <circle cx="17.5" cy="5.5" r="2.4" />
                <circle cx="17.5" cy="18.5" r="2.4" />
                <path d="M8.2 10.9l7.1-4.2M8.2 13.1l7.1 4.2" />
              </svg>
              Share profile
            </button>
          </div>
          <p className="mt-4 h-5 font-mono text-[10px] uppercase tracking-[0.22em] text-aqua" aria-live="polite">
            {note}
          </p>
        </Reveal>

        {/* phone + profiles */}
        <Reveal delay={420}>
          <div className="mx-auto mt-8 grid max-w-4xl gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
            <div className={CARD}>
              <div className="flex items-center justify-between gap-3">
                <span className={LABEL}>Phone</span>
                <CopyButton text={contact.phoneCopy} label="Copy" />
              </div>
              <a href={contact.phoneHref} className={`${VALUE} tabular-nums`}>
                {contact.phoneDisplay}
              </a>
              <p className={SUB}>Tap to call</p>
            </div>

            <a href={contact.linkedin.href} target="_blank" rel="noreferrer" className={CARD}>
              <span className="flex items-center justify-between gap-3">
                <span className={LABEL}>LinkedIn</span>
                <ArrowUpRight className={ARROW} />
              </span>
              <span className={VALUE}>{contact.linkedin.handle}</span>
              <span className={SUB}>linkedin.com</span>
            </a>

            <a href={contact.github.href} target="_blank" rel="noreferrer" className={CARD}>
              <span className="flex items-center justify-between gap-3">
                <span className={LABEL}>GitHub</span>
                <ArrowUpRight className={ARROW} />
              </span>
              <span className={VALUE}>{contact.github.handle}</span>
              <span className={SUB}>github.com</span>
            </a>
          </div>
        </Reveal>

        {/* meta strip */}
        <Reveal delay={480}>
          <div className="mx-auto mt-12 grid max-w-3xl gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
            <div className="bg-ink p-5 text-left transition-colors duration-300 hover:bg-deep">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-mist">Local time</p>
              <p className="mt-2 font-mono text-lg text-snow tabular-nums">
                {time} <span className="text-xs text-aqua">IST</span>
              </p>
            </div>
            <div className="bg-ink p-5 text-left transition-colors duration-300 hover:bg-deep">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-mist">Location</p>
              <p className="mt-2 font-mono text-lg text-snow">{profile.location}</p>
            </div>
            <div className="bg-ink p-5 text-left transition-colors duration-300 hover:bg-deep">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-mist">Status</p>
              <p className="mt-2 flex items-center gap-2.5 font-mono text-lg text-snow">
                <span className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-aqua" />
                Open to internships
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const time = useISTTime();
  const year = new Date().getFullYear();

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <footer className="relative border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-8 md:px-8">
        <div className="flex items-center gap-4">
          <Diamond className="h-2 w-2" />
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
            © {year} <span className="text-snow">{profile.name}</span>
          </p>
        </div>

        <button type="button" onClick={backToTop} className="btn btn-ghost group" style={{ padding: "0.65rem 1.1rem" }}>
          Back to top
          <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">↑</span>
        </button>

        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
          {profile.degree} · {profile.specialisationShort} · {profile.year}
          <span className="text-aqua"> · </span>
          {time} IST
        </p>
      </div>
    </footer>
  );
}

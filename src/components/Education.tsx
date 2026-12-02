import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { SELECT_CREDENTIAL } from "../events";
import { certificateScan, credentials, internship, profile } from "../data";
import { CertificateDoc, CertificateModal } from "./Certificate";
import { ArrowUpRight } from "./Bits";
import CopyButton from "./CopyButton";
import { Kicker, MaskText, Reveal } from "./Reveal";

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3.5">
      <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">{label}</dt>
      <dd className="flex flex-wrap items-center justify-end gap-2.5 text-right text-sm text-snow/85">
        {children}
      </dd>
    </div>
  );
}

function PanelHeader({ title, status }: { title: string; status: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.26em] text-mist">
      <span>
        {title}
        <span className="text-aqua">_</span>
      </span>
      <span className="flex items-center gap-2 text-aqua">
        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-aqua" />
        {status}
      </span>
    </div>
  );
}

const degreeRows: Array<[string, string]> = [
  ["Degree", profile.degree],
  ["Field", profile.field],
  ["Specialisation", profile.specialisation],
  ["Year", `${profile.year} — in progress`],
];

export default function Education() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const credential = credentials[active] ?? credentials[0];

  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  // other sections can pre-select a certificate (e.g. "See the certificate" in My field)
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const i = credentials.findIndex((c) => c.id === id);
      if (i >= 0) setActive(i);
    };
    window.addEventListener(SELECT_CREDENTIAL, onSelect);
    return () => window.removeEventListener(SELECT_CREDENTIAL, onSelect);
  }, []);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = credentials.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="education" className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* ── left: heading, degree, internship ── */}
          <div className="lg:col-span-5">
            <Reveal>
              <Kicker num="IV" label="Education & certifications" />
            </Reveal>

            <h2 className="mt-6 font-display text-5xl font-medium leading-[0.95] tracking-[-0.01em] md:text-6xl">
              <MaskText delay={60}>Student now,</MaskText>
              <MaskText delay={160} className="italic text-aqua">
                engineer in
              </MaskText>
              <MaskText delay={260}>the making.</MaskText>
            </h2>

            <Reveal delay={220}>
              <p className="mt-7 max-w-sm leading-relaxed text-mist">
                A degree in the making, an internship done, two certificates on the wall — and a
                long list of things I can&apos;t wait to learn next.
              </p>
            </Reveal>

            <Reveal delay={280}>
              <div className="panel mt-10">
                <PanelHeader title="Education" status="In progress" />
                <p className="aqua-text px-5 pb-2 pt-7 font-display text-7xl font-medium leading-none tracking-[-0.02em] md:text-8xl">
                  {profile.degree}
                </p>
                <p className="px-5 pb-6 text-base text-snow/85">{profile.field}</p>
                <dl className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
                  {degreeRows.map(([label, value]) => (
                    <DetailRow key={label} label={label}>
                      {value}
                    </DetailRow>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="panel mt-6">
                <PanelHeader title="Experience" status="Completed" />
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
                    {internship.period} · {internship.duration}
                  </p>
                  <p className="mt-2 font-display text-3xl font-medium leading-tight tracking-[-0.01em]">
                    {internship.role}
                  </p>
                  <p className="mt-1 text-sm text-aqua">{internship.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    A one-month, {internship.approved} internship programme.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ── right: certificate viewer ── */}
          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <article className="panel no-spot">
                <div role="tablist" aria-label="Certificates" className="flex border-b border-[var(--line)]">
                  {credentials.map((c, i) => {
                    const selected = i === active;
                    return (
                      <button
                        key={c.id}
                        ref={(el) => {
                          tabRefs.current[i] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`cert-tab-${c.id}`}
                        aria-selected={selected}
                        aria-controls="cert-panel"
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setActive(i)}
                        onKeyDown={(e) => onTabKey(e, i)}
                        className={`relative flex-1 cursor-pointer px-3 py-4 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 sm:px-5 sm:text-[11px] ${
                          selected ? "bg-deep text-snow" : "text-mist hover:bg-deep/60 hover:text-snow"
                        }`}
                      >
                        <span className={selected ? "text-aqua" : "text-mist/70"}>0{i + 1}</span>
                        <span className="ml-2">{c.tab}</span>
                        <span
                          className={`absolute inset-x-0 bottom-0 h-px origin-left bg-aqua transition-transform duration-500 ${
                            selected ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {credential && (
                  <div
                    key={credential.id}
                    role="tabpanel"
                    id="cert-panel"
                    aria-labelledby={`cert-tab-${credential.id}`}
                    className="cert-swap"
                  >
                    <div className="p-4 md:p-6">
                      <div className="group relative">
                        <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                          <CertificateDoc credential={credential} scan={certificateScan(credential.id)} />
                        </div>
                        <button
                          type="button"
                          onClick={openModal}
                          aria-label={`View the ${credential.title} certificate full size`}
                          className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
                        />
                        <span className="pointer-events-none absolute bottom-3 right-3 z-20 border border-aqua/30 bg-ink/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-snow opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                          Click to enlarge
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-[var(--line)] p-5 md:p-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-aqua">
                        {credential.eyebrow}
                      </p>
                      <h3 className="mt-2 font-display text-3xl font-medium leading-[1.05] tracking-[-0.01em] md:text-4xl">
                        {credential.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-mist">
                        {credential.summary}
                      </p>

                      <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                        {credential.details.map((d) => (
                          <DetailRow key={d.label} label={d.label}>
                            {d.value}
                          </DetailRow>
                        ))}
                        <DetailRow label={credential.credential.label}>
                          <span className="break-all font-mono text-[13px] text-snow">
                            {credential.credential.value}
                          </span>
                          <CopyButton text={credential.credential.value} label="Copy" />
                        </DetailRow>
                      </dl>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {credential.skills.map((skill) => (
                          <span
                            key={skill}
                            className="cursor-default border border-aqua/35 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-aqua"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <button type="button" onClick={openModal} className="btn btn-aqua group">
                          View full size
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </button>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                          or click the certificate
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            </Reveal>
          </div>
        </div>
      </div>

      <CertificateModal
        credential={credential}
        scan={credential ? certificateScan(credential.id) : undefined}
        open={open}
        onClose={closeModal}
      />
    </section>
  );
}

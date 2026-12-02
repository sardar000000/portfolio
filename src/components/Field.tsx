import { useState } from "react";
import { pillars, profile, projects } from "../data";
import { selectCredential } from "../events";
import { ArrowUpRight, PlusIcon } from "./Bits";
import { Kicker, MaskText, Reveal } from "./Reveal";

const TEXT_LINK =
  "group inline-flex items-center gap-2 border-b border-aqua/50 pb-1 font-mono text-[10px] uppercase tracking-[0.22em] text-aqua transition-colors duration-300 hover:border-aqua hover:text-snow";

const ARROW = "h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

export default function Field() {
  const [open, setOpen] = useState(0);

  return (
    <section id="field" className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* sticky intro column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Kicker num="I" label="My field" />
              </Reveal>

              <h2 className="mt-6 font-display text-[2.6rem] font-medium leading-[0.98] tracking-[-0.01em] md:text-5xl">
                <MaskText delay={60}>Computer science,</MaskText>
                <MaskText delay={160} className="italic text-aqua">
                  specialised
                </MaskText>
                <MaskText delay={260}>in intelligence.</MaskText>
              </h2>

              <Reveal delay={220}>
                <p className="mt-7 max-w-sm leading-relaxed text-mist">
                  {profile.degree} in {profile.field}, with a specialisation in{" "}
                  {profile.specialisation} — the full computer science core, plus a track built
                  around AI. These are the six pillars it rests on.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <dl className="mt-9 grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)]">
                  <div className="bg-ink p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">Degree</dt>
                    <dd className="mt-1.5 font-display text-2xl font-medium">{profile.degree}</dd>
                  </div>
                  <div className="bg-ink p-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">Branch</dt>
                    <dd className="mt-1.5 font-display text-2xl font-medium">{profile.specialisationShort}</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>

          {/* the six pillars */}
          <div className="lg:col-span-7">
            <div className="border-t border-[var(--line)]">
              {pillars.map((pillar, i) => {
                const isOpen = open === i;
                const panelId = `pillar-panel-${pillar.num}`;
                const linked = pillar.projects
                  ? pillar.projects
                      .map((id) => projects.find((p) => p.id === id))
                      .filter((p): p is NonNullable<typeof p> => Boolean(p))
                  : [];
                const hasLinks = Boolean(pillar.proof) || linked.length > 0;

                return (
                  <Reveal key={pillar.num} delay={i * 60}>
                    <div
                      className={`border-b border-[var(--line)] transition-colors duration-300 ${
                        isOpen ? "bg-deep/50" : "hover:bg-deep/30"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="group flex w-full cursor-pointer items-center justify-between gap-5 px-2 py-6 text-left md:px-4 md:py-7"
                      >
                        <span className="flex items-baseline gap-4 md:gap-7">
                          <span
                            className={`font-mono text-[11px] tracking-[0.1em] transition-colors duration-300 ${
                              isOpen ? "text-aqua" : "text-mist group-hover:text-aqua"
                            }`}
                          >
                            ({pillar.num})
                          </span>
                          <span className="font-display text-2xl font-medium leading-tight tracking-[-0.01em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 sm:text-3xl">
                            {pillar.title}
                          </span>
                        </span>

                        <span className="flex shrink-0 items-center gap-6">
                          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-mist sm:block lg:hidden xl:block">
                            {pillar.focus}
                          </span>
                          <PlusIcon open={isOpen} />
                        </span>
                      </button>

                      <div
                        id={panelId}
                        role="region"
                        className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="max-w-2xl px-2 pb-9 sm:pl-[4.4rem] md:px-4 md:pl-[5.5rem]">
                            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-aqua">
                              {pillar.focus}
                            </p>
                            <p className="mt-3 leading-relaxed text-mist">{pillar.desc}</p>

                            <div className="mt-5 flex flex-wrap gap-2">
                              {pillar.topics.map((topic) => (
                                <span
                                  key={topic}
                                  className="cursor-default border border-[var(--line)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-snow/75"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>

                            {hasLinks && (
                              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                                {pillar.proof && (
                                  <a
                                    href="#education"
                                    onClick={() => selectCredential(pillar.proof ?? "")}
                                    className={TEXT_LINK}
                                  >
                                    See the certificate
                                    <ArrowUpRight className={ARROW} />
                                  </a>
                                )}
                                {linked.map((project) => (
                                  <a key={project.id} href={`#project-${project.id}`} className={TEXT_LINK}>
                                    See {project.title}
                                    <ArrowUpRight className={ARROW} />
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

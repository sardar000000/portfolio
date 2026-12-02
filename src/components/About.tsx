import { contact, credentials, internship, journey, profile } from "../data";
import { selectCredential } from "../events";
import { useInView } from "../hooks";
import { ArrowUpRight } from "./Bits";
import { Kicker, MaskText, Reveal } from "./Reveal";

interface ReachRow {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

const reachRows: ReachRow[] = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Phone", value: contact.phoneDisplay, href: contact.phoneHref },
  { label: "LinkedIn", value: contact.linkedin.handle, href: contact.linkedin.href, external: true },
  { label: "GitHub", value: contact.github.handle, href: contact.github.href, external: true },
];

const TEXT_LINK =
  "group inline-flex items-center gap-2 border-b border-aqua/50 pb-1 font-mono text-[10px] uppercase tracking-[0.22em] text-aqua transition-colors duration-300 hover:border-aqua hover:text-snow";

/** "Year two of four" — how far through the degree I am. */
function DegreeProgress() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const years = Array.from({ length: profile.yearsTotal }, (_, i) => i + 1);

  return (
    <div ref={ref} className="panel p-5 md:p-6">
      <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.26em] text-mist">
        <span>
          Degree progress<span className="text-aqua">_</span>
        </span>
        <span className="flex items-center gap-2 text-aqua">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-aqua" />
          In progress
        </span>
      </div>

      <p className="mt-4 font-display text-4xl font-medium leading-none tracking-[-0.01em] md:text-5xl">
        Year <span className="italic text-aqua">two</span> of four.
      </p>

      <ol className="mt-6 grid grid-cols-4 gap-2">
        {years.map((y) => {
          const done = y < profile.yearNumber;
          const now = y === profile.yearNumber;
          return (
            <li key={y}>
              <span className="block h-1.5 bg-[var(--line-strong)]">
                {y <= profile.yearNumber && (
                  <span
                    className={`block h-full origin-left bg-aqua transition-transform duration-700 ease-out ${now ? "opacity-60" : ""} ${
                      inView ? "scale-x-100" : "scale-x-0"
                    }`}
                    style={{ transitionDelay: `${y * 140}ms` }}
                  />
                )}
              </span>
              <span
                className={`mt-2 block font-mono text-[10px] uppercase tracking-[0.18em] ${
                  now ? "text-aqua" : done ? "text-snow/80" : "text-mist/60"
                }`}
              >
                {now ? "Now" : done ? "Done" : `Year ${y}`}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Vertical timeline; the rail draws itself when it scrolls into view. */
function Journey() {
  const { ref, inView } = useInView<HTMLOListElement>(0.1);

  return (
    <ol ref={ref} className="relative">
      <span
        aria-hidden="true"
        className={`absolute bottom-3 left-[7px] top-3 w-px origin-top bg-gradient-to-b from-aqua via-aqua/70 to-aqua/10 transition-transform duration-[2000ms] ease-out ${
          inView ? "scale-y-100" : "scale-y-0"
        }`}
      />

      {journey.map((m, i) => (
        <li key={m.title} className="relative pb-10 pl-11 last:pb-0">
          <span className="absolute left-0 top-0.5 grid h-[15px] w-[15px] place-items-center" aria-hidden="true">
            {m.next ? (
              <span className="h-[13px] w-[13px] rounded-full border border-dashed border-aqua/80 bg-ink" />
            ) : (
              <span
                className={`relative h-[13px] w-[13px] rounded-full bg-ink ring-aqua ${
                  m.current ? "ring-2" : "ring-1 ring-aqua/70"
                }`}
              >
                <span className="absolute inset-[3px] rounded-full bg-aqua" />
              </span>
            )}
            {m.current && <span className="pulse-dot absolute h-[13px] w-[13px] rounded-full bg-aqua" />}
          </span>

          <Reveal delay={i * 120} y={18}>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-aqua">{m.label}</p>
            <h3 className="mt-1.5 font-display text-2xl font-medium leading-tight tracking-[-0.01em] text-snow md:text-3xl">
              {m.title}
            </h3>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed text-mist">{m.text}</p>

            {m.credential && (
              <a href="#education" onClick={() => selectCredential(m.credential ?? "")} className={`mt-4 ${TEXT_LINK}`}>
                See the certificate
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            {m.next && (
              <a href="#contact" className="btn btn-ghost group mt-5" style={{ padding: "0.65rem 1.1rem" }}>
                Get in touch
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export default function About() {
  const course = credentials.find((c) => c.kind === "course");

  return (
    <section id="about" className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <Kicker num="III" label="About" />
        </Reveal>

        <h2 className="mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.01em] md:text-5xl">
          <MaskText delay={60}>
            Studying <span className="italic text-aqua">AIML</span>. One AI
          </MaskText>
          <MaskText delay={180}>internship in. And just</MaskText>
          <MaskText delay={300}>
            <span className="aqua-text italic">getting started</span>.
          </MaskText>
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* bio + contact */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="max-w-xl leading-relaxed text-snow/85">
                  I&apos;m{" "}
                  <strong className="font-semibold text-snow">{profile.name}</strong>, a{" "}
                  {profile.year.toLowerCase()} {profile.degree} student in {profile.field},
                  specialising in {profile.specialisation}. I&apos;m the kind of student who reads
                  the docs for fun, then builds the thing just to see it run.
                </p>
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-5 max-w-xl leading-relaxed text-mist">
                  So far that has added up to a one-month stint as{" "}
                  <span className="text-snow">
                    {internship.role} at {internship.org}
                  </span>
                  {course && (
                    <>
                      {" "}
                      and a certificate in <span className="text-snow">{course.title}</span>
                    </>
                  )}
                  . Not a bad start — and it is only a start.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-5 max-w-xl leading-relaxed text-mist">
                  I&apos;m looking for my next internship, hackathon teams and people who&apos;ll
                  tell me when my code could be better. If that&apos;s you, say hi.
                </p>
              </Reveal>

              <Reveal delay={280}>
                <div className="panel mt-10">
                  <p className="border-b border-[var(--line)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.26em] text-mist">
                    Reach me<span className="text-aqua">_</span>
                  </p>
                  <ul className="divide-y divide-[var(--line)]">
                    {reachRows.map((r) => (
                      <li
                        key={r.label}
                        className="group flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3.5 transition-colors duration-300 hover:bg-deep/70"
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist transition-colors duration-300 group-hover:text-aqua">
                          {r.label}
                        </span>
                        <a
                          href={r.href}
                          target={r.external ? "_blank" : undefined}
                          rel={r.external ? "noreferrer" : undefined}
                          className="break-all text-right text-sm text-snow/85 underline decoration-[var(--line-strong)] underline-offset-4 transition-colors duration-300 hover:text-aqua hover:decoration-aqua/60"
                        >
                          {r.value}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          {/* degree progress + timeline */}
          <div className="lg:col-span-7">
            <Reveal>
              <DegreeProgress />
            </Reveal>

            <Reveal delay={120}>
              <p className="mb-8 mt-14 font-mono text-[10px] uppercase tracking-[0.26em] text-mist">
                The B.Tech so far<span className="text-aqua">_</span>
              </p>
              <Journey />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { ComponentType, ReactNode } from "react";
import { GITHUB_URL, GITHUB_USER, projects } from "../data";
import type { Project, ProjectArt } from "../data";
import { ArrowUpRight } from "./Bits";
import { Kicker, MaskText, Reveal } from "./Reveal";

/* Schematic illustrations in the site's palette — one per project theme. */

const AQUA = "#5eead4";
const CORAL = "#ff8a73";

function Grid() {
  const v = Array.from({ length: 9 }, (_, i) => 40 * (i + 1));
  const h = Array.from({ length: 4 }, (_, i) => 50 * (i + 1));
  return (
    <g stroke="currentColor" strokeOpacity="0.06">
      {v.map((x) => (
        <path key={`v${x}`} d={`M${x} 0V250`} />
      ))}
      {h.map((y) => (
        <path key={`h${y}`} d={`M0 ${y}H400`} />
      ))}
    </g>
  );
}

function Board() {
  // one valid 8-queens solution: row i → column QUEENS[i]
  const QUEENS = [1, 7, 4, 6, 8, 2, 5, 3];
  const size = 24;
  const ox = (400 - size * 8) / 2;
  const oy = (250 - size * 8) / 2;
  const cells = [];
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if ((r + c) % 2 === 0) {
        cells.push(
          <rect key={`${r}-${c}`} x={ox + c * size} y={oy + r * size} width={size} height={size} fill="currentColor" fillOpacity="0.1" />
        );
      }
    }
  }
  return (
    <g>
      {cells}
      <rect x={ox} y={oy} width={size * 8} height={size * 8} fill="none" stroke={AQUA} strokeWidth="2" rx="4" />
      {QUEENS.map((col, row) => (
        <circle key={row} cx={ox + (col - 1) * size + size / 2} cy={oy + row * size + size / 2} r="7" fill={CORAL} />
      ))}
    </g>
  );
}

function Churn() {
  const c = 2 * Math.PI * 78;
  return (
    <g>
      <g fill="none" strokeWidth="16" transform="rotate(-90 140 125)">
        <circle cx="140" cy="125" r="78" stroke="currentColor" strokeOpacity="0.12" />
        <circle cx="140" cy="125" r="78" stroke={AQUA} strokeDasharray={`${c * 0.62} ${c}`} />
        <circle cx="140" cy="125" r="78" stroke={CORAL} strokeDasharray={`0 ${c * 0.62} ${c * 0.2} ${c}`} />
      </g>
      <circle cx="140" cy="125" r="46" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="2 6" />
      {[52, 84, 66, 118].map((h, i) => (
        <rect
          key={h}
          x={262 + i * 30}
          y={188 - h}
          width="16"
          height={h}
          fill={i === 3 ? AQUA : "currentColor"}
          fillOpacity={i === 3 ? 1 : 0.16}
          rx="2"
        />
      ))}
      <path d="M252 188H382" stroke="currentColor" strokeOpacity="0.25" />
    </g>
  );
}

function Stock() {
  return (
    <g fill="none">
      <path d="M40 200H360M40 200V52" stroke="currentColor" strokeOpacity="0.28" />
      <path d="M40 162H360M40 125H360M40 88H360" stroke="currentColor" strokeOpacity="0.08" />
      <path d="M312 52V200" stroke="#4d8dff" strokeOpacity="0.6" strokeDasharray="3 7" />
      <path
        d="M40 180L70 162L100 170L130 142L160 152L190 120L220 130L250 98L280 110L312 80"
        stroke={AQUA}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M312 80L338 70L364 54" stroke={CORAL} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 8" />
      <circle cx="312" cy="80" r="5.5" fill="#060d1c" stroke={AQUA} strokeWidth="2.5" />
    </g>
  );
}

function Route() {
  const stops: Array<[number, number]> = [
    [50, 196],
    [150, 108],
    [200, 92],
    [268, 128],
    [352, 58],
  ];
  return (
    <g fill="none">
      <path d="M0 70C80 60 120 110 200 96S330 40 400 64" stroke="currentColor" strokeOpacity="0.12" />
      <path d="M62 0C72 70 42 150 86 250" stroke="currentColor" strokeOpacity="0.12" />
      <path d="M300 0C280 80 332 160 312 250" stroke="currentColor" strokeOpacity="0.12" />
      <path d="M0 172C90 152 160 202 240 178S340 130 400 150" stroke="currentColor" strokeOpacity="0.12" />
      <path
        d="M50 196C112 150 122 90 200 92S262 150 352 58"
        stroke={AQUA}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="2 9"
      />
      {stops.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#0b1630" stroke={AQUA} strokeWidth="2.5" />
      ))}
      <circle cx="200" cy="92" r="20" stroke={CORAL} strokeOpacity="0.4" />
      <circle cx="200" cy="92" r="9" fill={CORAL} />
    </g>
  );
}

const ART: Record<ProjectArt, ComponentType> = { board: Board, churn: Churn, stock: Stock, route: Route };

function ProjectCard({ project }: { project: Project }) {
  const Art = ART[project.art];

  return (
    <a
      id={`project-${project.id}`}
      href={`${GITHUB_URL}/${project.repo}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.title} — open the repository on GitHub in a new tab`}
      className="panel group flex h-full scroll-mt-28 flex-col"
    >
      <div className="relative overflow-hidden border-b border-[var(--line)] bg-ink">
        <div className="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
          {project.img ? (
            <img
              src={project.img}
              alt={`Sample output of ${project.title}: an 8 by 8 board with eight queens`}
              loading="lazy"
              className="block aspect-[16/10] w-full object-cover"
            />
          ) : (
            <ArtFrame>
              <Art />
            </ArtFrame>
          )}
        </div>
        <span className="absolute left-4 top-4 border border-[var(--line-strong)] bg-ink/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-aqua backdrop-blur-sm">
          {project.kind}
        </span>
        <span className="absolute right-4 top-4 flex h-10 w-10 -translate-y-1 items-center justify-center rounded-full bg-aqua text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-7">
        <h3 className="font-display text-3xl font-medium leading-tight tracking-[-0.01em] text-snow transition-colors duration-300 group-hover:text-aqua md:text-4xl">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-mist">{project.desc}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-[var(--line)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-snow/75"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
            <span>Updated {project.updated}</span>
            <span className="inline-flex items-center gap-2 text-aqua">
              View on GitHub
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}

function ArtFrame({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 250"
      className="block aspect-[16/10] w-full text-snow"
      aria-hidden="true"
    >
      <Grid />
      {children}
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative border-b border-[var(--line)]">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <Kicker num="II" label="Projects" />
            </Reveal>
            <h2 className="mt-6 font-display text-5xl font-medium leading-[0.95] tracking-[-0.01em] md:text-6xl">
              <MaskText delay={60}>Real projects,</MaskText>
              <MaskText delay={160} className="italic text-aqua">
                straight from GitHub.
              </MaskText>
            </h2>
          </div>

          <Reveal delay={200}>
            <p className="max-w-sm leading-relaxed text-mist">
              Four things I have built and pushed — two machine learning models, a backtracking
              visualiser and a full-stack campus app. Each card opens its repository.
            </p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="group mt-5 inline-flex items-center gap-2 border-b border-aqua/50 pb-1 font-mono text-[10px] uppercase tracking-[0.22em] text-aqua transition-colors duration-300 hover:border-aqua hover:text-snow"
            >
              github.com/{GITHUB_USER}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 110} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


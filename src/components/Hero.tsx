import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { PORTRAIT, profile } from "../data";
import { Diamond, Rosette, ShortRule } from "./Bits";

/**
 * FIRST-PAGE PHOTO
 * There is no frame or placeholder: the photo itself sits behind the first screen
 * as a see-through background. On a computer it is clear on the right, with a dark
 * fade behind the name on the left. On a phone it is clear at the top, with the
 * text over a dark fade at the bottom.
 *  1. a photo file in the project (see src/data.ts) — shown to everyone
 *  2. otherwise, a photo chosen with the small "Add photo" button — kept in this browser
 */
const PHOTO_KEY = "ps.hero-photo.v1";
const MAX_SIDE = 2000;

function readStoredPhoto(): string {
  try {
    return window.localStorage.getItem(PHOTO_KEY) ?? "";
  } catch {
    return "";
  }
}

/** Shrink the chosen picture so it fits in browser storage; return it as a JPEG data URL. */
function toStoredPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("could not read the file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("could not open the picture"));
      img.onload = () => {
        try {
          const k = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
          const w = Math.max(1, Math.round(img.naturalWidth * k));
          const h = Math.max(1, Math.round(img.naturalHeight * k));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const g = canvas.getContext("2d");
          if (!g) throw new Error("no canvas");
          g.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        } catch (err) {
          reject(err instanceof Error ? err : new Error("could not prepare the picture"));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function CameraIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13.2" r="3.2" />
    </svg>
  );
}

export default function Hero() {
  const filePhoto = PORTRAIT;
  const [localPhoto, setLocalPhoto] = useState<string>(readStoredPhoto);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const photo = filePhoto ?? localPhoto;
  const canEdit = !filePhoto; // a photo that ships with the project always wins

  const openPicker = () => inputRef.current?.click();

  const onPick = async (e: ChangeEvent<HTMLInputElement>) => {
    const next = e.target.files?.[0] ?? null;
    e.target.value = ""; // so the same picture can be chosen again later
    if (!next) return;
    try {
      const url = await toStoredPhoto(next);
      setLocalPhoto(url);
      setFailed(false);
      try {
        window.localStorage.setItem(PHOTO_KEY, url);
      } catch {
        /* storage refused or full: the photo simply lasts for this visit */
      }
    } catch {
      setFailed(true);
    }
  };

  useEffect(() => {
    if (!failed) return;
    const t = window.setTimeout(() => setFailed(false), 6000);
    return () => window.clearTimeout(t);
  }, [failed]);

  return (
    <section id="top" className="relative overflow-hidden">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {photo ? (
          <>
            {/* the photo itself, nearly at full strength */}
            <img
              src={photo}
              alt=""
              className="absolute inset-0 h-full w-full origin-bottom scale-[1.3] object-cover object-bottom opacity-90 brightness-110 saturate-105 lg:origin-center lg:scale-100 lg:object-[50%_53%] lg:opacity-95"
            />
            {/* phone: clear at the top, dark under the text at the bottom */}
            <div
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,13,28,0.9) 0%, rgba(6,13,28,0) 16%, rgba(6,13,28,0) 38%, rgba(6,13,28,0.9) 62%, rgba(6,13,28,0.97) 100%)",
              }}
            />
            {/* computer: dark behind the name on the left, clear on the right */}
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background:
                  "linear-gradient(90deg, rgba(6,13,28,0.96) 0%, rgba(6,13,28,0.88) 30%, rgba(6,13,28,0.45) 52%, rgba(6,13,28,0.08) 70%, rgba(6,13,28,0.3) 100%)",
              }}
            />
            {/* computer: short fades under the menu and into the next section */}
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,13,28,0.9) 0%, rgba(6,13,28,0) 12%, rgba(6,13,28,0) 78%, rgba(6,13,28,1) 100%)",
              }}
            />
          </>
        ) : (
          <>
            <div className="drift absolute -top-48 right-[-12%] h-[620px] w-[820px] rounded-full bg-aqua/[0.1] blur-[150px]" />
            <div className="drift-slow absolute -bottom-56 left-[-14%] h-[620px] w-[760px] rounded-full bg-azure/[0.2] blur-[160px]" />
            <Rosette className="absolute -right-56 -top-44 hidden h-[920px] w-[920px] text-aqua/10 lg:block" />
            <Rosette className="absolute left-1/2 top-6 h-[620px] w-[620px] -translate-x-1/2 text-aqua/[0.08] lg:hidden" />
          </>
        )}
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-5 pb-10 pt-28 md:px-8">
        {/* status row */}
        <div
          className="hero-fade flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-mist md:text-[11px]"
          style={{ animationDelay: "150ms" }}
        >
          <p className="flex items-center gap-3">
            <Diamond className="h-1.5 w-1.5" />
            {profile.degree} · {profile.specialisationShort} · {profile.year}
          </p>
          <p>{profile.location} — open to internships</p>
        </div>
        <div className="hairline hero-fade mt-5" style={{ animationDelay: "200ms" }} aria-hidden="true" />

        {/* spacing: on a phone with a photo the text sits at the bottom, leaving the picture clear above */}
        <div className="flex-1" aria-hidden="true" />

        <div className="mt-8 grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* name + intro */}
          <div className="lg:col-span-7">
            {/* the name also shrinks on short laptop screens so the buttons stay on the first screen */}
            <h1 className="font-display text-[length:clamp(4rem,min(13.5vw,18vh),12rem)] font-medium leading-[0.88] tracking-[-0.02em]">
              <span className="block overflow-hidden pb-[0.08em] pr-[0.12em] pt-[0.1em]">
                <span className="hero-rise block" style={{ animationDelay: "250ms" }}>
                  Pritham
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.14em] pr-[0.2em]">
                <span
                  className="hero-rise aqua-text block italic"
                  style={{ animationDelay: "420ms" }}
                >
                  Sardar
                  <span className="text-coral" style={{ WebkitTextFillColor: "#ff8a73" }}>
                    .
                  </span>
                </span>
              </span>
            </h1>

            <div className="hero-fade mt-7" style={{ animationDelay: "600ms" }}>
              <ShortRule />
            </div>

            <p
              className="hero-fade legible mt-6 max-w-xl text-base leading-relaxed text-mist md:text-lg"
              style={{ animationDelay: "680ms" }}
            >
              {profile.year} {profile.degree} student in{" "}
              <span className="text-snow">{profile.field}</span>, specialising in{" "}
              <span className="text-snow">AI &amp; Machine Learning</span>. One AI internship done,
              Python certified, and four projects public on GitHub — this is only the start.
            </p>

            <div
              className="hero-fade mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "780ms" }}
            >
              <a href="#projects" className="btn btn-aqua group">
                See my projects
                <span className="inline-block transition-transform duration-300 group-hover:translate-y-1">↓</span>
              </a>
              <a href="#contact" className="btn btn-ghost group">
                Get in touch
                <span
                  className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>

          {/* the right side stays free: that is where the picture shows through */}
          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
        </div>

        <div className={photo ? "hidden lg:block lg:flex-1" : "flex-1"} aria-hidden="true" />

        {/* scroll hint */}
        <div className="hero-fade mt-10 flex items-center gap-4" style={{ animationDelay: "950ms" }}>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist">Scroll</span>
          <span className="relative block h-px w-24 overflow-hidden bg-[var(--line-strong)]">
            <span className="slide-line absolute inset-y-0 w-1/2 bg-aqua" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist">to explore</span>
        </div>
      </div>

      {/* owner controls: add or change the picture, or a message if one could not be opened */}
      {canEdit && (
        <>
          <button
            type="button"
            onClick={openPicker}
            className="absolute bottom-7 right-5 z-10 inline-flex cursor-pointer items-center gap-2 border border-[var(--line-strong)] bg-ink/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mist backdrop-blur-sm transition-colors duration-300 hover:border-aqua hover:text-aqua md:right-8"
          >
            <CameraIcon />
            {photo ? "Change photo" : "Add photo"}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={onPick}
            className="pointer-events-none absolute left-0 top-0 h-px w-px opacity-0"
            tabIndex={-1}
            aria-hidden="true"
          />
          {failed && (
            <p
              role="alert"
              className="absolute bottom-20 right-5 z-10 max-w-[16rem] border border-coral/60 bg-ink/90 px-4 py-3 text-right text-xs leading-relaxed text-snow md:right-8"
            >
              That file could not be opened as a picture. Please try a JPG, PNG or WEBP image.
            </p>
          )}
        </>
      )}
    </section>
  );
}

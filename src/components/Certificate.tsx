import { useEffect, useId, useRef } from "react";
import type { CourseCredential, Credential, InternshipCredential, Signatory } from "../data";
import { createPortal } from "react-dom";
import CopyButton from "./CopyButton";
import "./Certificate.css";

/* ─────────────────────────────────────────────────────────────────────
   These are re-creations of the originals. To show an original scan
   instead, add  src/assets/certificate-<id>.jpg  — see src/data.ts.
   ───────────────────────────────────────────────────────────────────── */

const LEAVES = Array.from({ length: 22 }, (_, i) => (360 / 22) * i);

/* ── small marks ───────────────────────────────────────────────────── */

function Medal() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gold = `cert-gold-${uid}`;
  const face = `cert-face-${uid}`;
  return (
    <svg viewBox="0 0 100 100" className="cert-medal" aria-hidden="true">
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7e38a" />
          <stop offset="0.45" stopColor="#d9ae35" />
          <stop offset="1" stopColor="#a97c1c" />
        </linearGradient>
        <radialGradient id={face} cx="0.38" cy="0.32" r="0.85">
          <stop offset="0" stopColor="#fff4bd" />
          <stop offset="0.55" stopColor="#f0c64f" />
          <stop offset="1" stopColor="#c3922a" />
        </radialGradient>
      </defs>

      <g fill={`url(#${gold})`}>
        {LEAVES.map((a) => (
          <g key={`o${a}`} transform={`rotate(${a} 50 50)`}>
            <ellipse cx="50" cy="7" rx="2.5" ry="5.4" transform="rotate(34 50 7)" />
          </g>
        ))}
        {LEAVES.map((a) => (
          <g key={`i${a}`} transform={`rotate(${a + 8.2} 50 50)`}>
            <ellipse cx="50" cy="13.5" rx="2.2" ry="4.8" transform="rotate(34 50 13.5)" />
          </g>
        ))}
      </g>

      <circle cx="50" cy="50" r="32" fill={`url(#${gold})`} />
      <circle cx="50" cy="50" r="27.5" fill={`url(#${face})`} stroke="#fff3bf" strokeWidth="0.8" />

      <g fill="#fff7d6" stroke="#b0861c" strokeWidth="0.7" strokeLinejoin="round">
        <path d="M40.6 35.4h18.8v8.3c0 6.5-4.2 11.4-9.4 11.4s-9.4-4.9-9.4-11.4z" />
        <path d="M48.3 55.1h3.4l1.5 5.6h-6.4z" />
        <path d="M43.4 60.7h13.2c1.3 0 2.3 1 2.3 2.3v1.6H41.1V63c0-1.3 1-2.3 2.3-2.3z" />
      </g>
      <g fill="none" stroke="#b0861c" strokeWidth="1.8" strokeLinecap="round">
        <path d="M40.6 37.4h-4.4c-1.6 0-2.7 1.3-2.5 2.9.7 5.1 3.6 8.5 8.2 9.5" />
        <path d="M59.4 37.4h4.4c1.6 0 2.7 1.3 2.5 2.9-.7 5.1-3.6 8.5-8.2 9.5" />
      </g>
    </svg>
  );
}

function InstacksMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="cert-mark-sm"
      fill="none"
      stroke="#1c2343"
      strokeWidth="2.6"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d="M8.5 3.5h-4v17h4" />
      <path d="M15.5 3.5h4v17h-4" />
      <path d="M9.6 20.5l4.8-17" />
    </svg>
  );
}

function GradstreetMark() {
  return (
    <svg viewBox="0 0 24 24" className="cert-mark" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#6d3f9a" />
      <path
        d="M17.6 8.2A6.6 6.6 0 1 0 18.6 12h-6"
        fill="none"
        stroke="#19b0a6"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlobeMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="codec-brand-mark"
      fill="none"
      stroke="#1f6fd0"
      strokeWidth="2"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="12" />
      <ellipse cx="16" cy="16" rx="5.5" ry="12" />
      <path d="M4 16h24M6.2 9.5h19.6M6.2 22.5h19.6" />
    </svg>
  );
}

function Sign({ name, role }: Signatory) {
  return (
    <div className="cert-sign">
      <p className="cert-sign-ink font-script" aria-hidden="true">
        {name}
      </p>
      <div className="cert-sign-line" />
      <p className="cert-sign-name">{name}</p>
      <p className="cert-sign-role">{role}</p>
    </div>
  );
}

/* ── layout 1: Instacks × Gradstreet course certificate ────────────── */

function CourseDoc({ credential }: { credential: CourseCredential }) {
  const c = credential;
  return (
    <div className="cert-mat">
      <span className="cert-corner" />
      <span className="cert-corner cert-corner-tr" />
      <span className="cert-corner cert-corner-bl" />
      <span className="cert-corner cert-corner-br" />

      <div className="cert-paper">
        <div className="cert-meta">
          <span>
            Certificate ID: <strong>{c.credential.value}</strong>
          </span>
          <span className="cert-meta-iso">{c.accreditation}</span>
        </div>

        <div className="cert-brands">
          <span className="cert-brand cert-brand-instacks font-body">
            <InstacksMark />
            Instacks
          </span>
          <span className="cert-divider" />
          <span className="cert-brand cert-brand-gradstreet font-body">
            <GradstreetMark />
            <span className="cert-gradstreet-text">
              <span className="cert-gradstreet-name">Gradstreet</span>
              <span className="cert-gradstreet-tag">Your partner for career success</span>
            </span>
          </span>
        </div>

        <p className="cert-title font-body">Certificate</p>
        <p className="cert-sub">
          <span className="cert-rule" />
          <span>Of completion</span>
          <span className="cert-rule" />
        </p>

        <p className="cert-presented">This certificate is proudly presented to</p>
        <p className="cert-name font-script">
          {c.awardedTo} {c.awardedToRef}
        </p>
        <span className="cert-goldline" />

        <p className="cert-body">
          Congratulations on successfully completing the <strong>{c.title}</strong> course! Your
          commitment is evident, and this certificate recognizes your hard work and achievement.
          May your newly acquired skills bring you success in your future endeavors.
        </p>

        <div className="cert-signs">
          <Sign {...c.signatories[0]} />
          <Medal />
          <Sign {...c.signatories[1]} />
        </div>
      </div>
    </div>
  );
}

/* ── layout 2: Codec Technologies internship certificate ───────────── */

function InternshipDoc({ credential }: { credential: InternshipCredential }) {
  const c = credential;
  const signer = c.signatories[0];
  return (
    <div className="cert-mat cert-mat-dark">
      <div className="codec">
        <div className="codec-head">
          <div className="codec-brand font-body">
            <GlobeMark />
            <span className="codec-brand-text">
              <span className="codec-brand-name">Codec</span>
              <span className="codec-brand-sub">Technologies</span>
            </span>
          </div>
          <div className="codec-nip font-body">
            <span className="codec-nip-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="codec-nip-text">
              <span className="codec-nip-1">National</span>
              <span className="codec-nip-2">Internship</span>
              <span className="codec-nip-3">Portal</span>
            </span>
          </div>
        </div>

        <div className="codec-title">
          <p className="codec-title-main font-body">
            Certificate
            <span className="codec-title-sub">Of internship</span>
          </p>
          <span className="codec-vrule" aria-hidden="true" />
          <p className="codec-award font-serif">
            This certificate is awarded to
            <strong>{c.awardedTo}</strong>
          </p>
        </div>

        <div className="codec-body">
          <p className="codec-from font-body">From {c.issuer}</p>
          <p className="codec-line">
            In recognition of his/her efforts and achievements in completing the {c.duration}{" "}
            {c.approved} internship program as
          </p>
          <p className="codec-role font-body">{c.title}</p>
          <p className="codec-line">
            Conducted from {c.from} to {c.to}
          </p>
        </div>

        <div className="codec-foot">
          <p className="codec-gfe">
            <span>Google for Education</span>
            <strong>Partner</strong>
          </p>
          <p className="codec-aicte">
            {c.credential.label} - {c.credential.value}
          </p>
          {signer && (
            <div className="codec-sign">
              <p className="codec-sign-ink font-script" aria-hidden="true">
                {signer.name}
              </p>
              <div className="codec-sign-line" />
              <p className="codec-sign-name">
                <em>{signer.name}</em>
                <em>{signer.role}</em>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── the document, at any size ─────────────────────────────────────── */

export function CertificateDoc({ credential, scan }: { credential: Credential; scan?: string }) {
  if (scan) {
    return (
      <div className="cert">
        <img
          src={scan}
          alt={`Certificate — ${credential.title}, awarded to ${credential.awardedTo}`}
          className="block w-full"
        />
      </div>
    );
  }

  return (
    <div className="cert">
      {credential.kind === "course" ? (
        <CourseDoc credential={credential} />
      ) : (
        <InternshipDoc credential={credential} />
      )}
    </div>
  );
}

/* ── full-size viewer ──────────────────────────────────────────────── */

interface ModalProps {
  credential: Credential | undefined;
  scan?: string;
  open: boolean;
  onClose: () => void;
}

export function CertificateModal({ credential, scan, open, onClose }: ModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = open && Boolean(credential);

  useEffect(() => {
    if (!isOpen) return;

    const previous =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      // keep focus inside the dialog
      const items = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = panelRef.current.contains(active);

      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previous?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen || !credential) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 font-body text-snow md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate — ${credential.title}`}
    >
      <div className="modal-fade absolute inset-0 bg-ink/90 backdrop-blur-sm" onClick={onClose} />

      <div
        ref={panelRef}
        className="modal-pop relative flex max-h-full w-full min-h-0 max-w-[1080px] flex-col"
      >
        <div className="min-h-0 overflow-y-auto overscroll-contain p-2 md:p-5">
          {/* sized to fit the viewport height so the whole document is visible at once */}
          <div
            className="mx-auto w-full"
            style={{ maxWidth: "max(300px, min(100%, calc((100dvh - 11rem) * 1.5)))" }}
          >
            <CertificateDoc credential={credential} scan={scan} />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 md:mt-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
            {credential.credential.label}{" "}
            <span className="break-all text-snow">{credential.credential.value}</span>
          </p>
          <div className="flex items-center gap-2">
            <CopyButton text={credential.credential.value} label="Copy" />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center gap-2 bg-aqua px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-snow active:scale-95"
            >
              Close
              <svg
                viewBox="0 0 24 24"
                className="h-3 w-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

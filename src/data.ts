/* ─────────────────────────────────────────────────────────────────────
   ✏️  Everything this site says about you lives in this one file, and
   all of it is real: what you told me, plus the four public projects
   on your GitHub (github.com/sardar000000).

   YOUR FILES go in  src/assets/  (jpg, png or webp all work):
     portrait.jpg               → becomes the profile photo in the hero
     certificate-python.jpg     → original scan, replaces the rebuilt Python card
     certificate-internship.jpg → original scan, replaces the rebuilt internship card
   ───────────────────────────────────────────────────────────────────── */

import imgNQueens from "./assets/project-nqueens.jpg";

/* ── Optional files ────────────────────────────────────────────────── */

/**
 * YOUR PROFILE PHOTO
 * Add the photo file anywhere in the project and it becomes the see-through
 * background of the first screen — any folder, any file name (jpg, png or webp).
 *   for example:  photo.jpg in the main folder, or any image in
 *                 src/assets/, public/, uploads/ or images/
 * A file named "portrait" or "photo" is preferred. The project image and the
 * certificate scans are left out of it.
 */
const imageFiles = import.meta.glob<string>(
  [
    "./assets/*.{jpg,jpeg,png,webp}",
    "../*.{jpg,jpeg,png,webp}",
    "../public/**/*.{jpg,jpeg,png,webp}",
    "../uploads/**/*.{jpg,jpeg,png,webp}",
    "../images/**/*.{jpg,jpeg,png,webp}",
  ],
  { eager: true, import: "default" }
);

const portraitCandidates = Object.entries(imageFiles).filter(
  ([file]) => !/\/(project-|certificate-)/.test(file)
);

export const PORTRAIT: string | undefined = (
  portraitCandidates.find(([file]) => /portrait|photo/i.test(file)) ?? portraitCandidates[0]
)?.[1];

const scanFiles = import.meta.glob<string>("./assets/certificate-*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

/** Original scan for a credential if src/assets/certificate-<id>.jpg exists. */
export function certificateScan(id: string): string | undefined {
  const hit = Object.entries(scanFiles).find(([file]) =>
    file.replace(/\.[a-z]+$/i, "").endsWith(`certificate-${id}`)
  );
  return hit?.[1];
}

/* ── You ───────────────────────────────────────────────────────────── */

export const profile = {
  name: "Pritham Sardar",
  degree: "B.Tech",
  field: "Computer Science & Engineering",
  specialisation: "Artificial Intelligence & Machine Learning",
  specialisationShort: "CSE (AIML)",
  year: "2nd year",
  yearNumber: 2,
  yearsTotal: 4,
  location: "India",
};

/* ── GitHub projects (public repositories) ─────────────────────────── */

export const GITHUB_USER = "sardar000000";
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

export type ProjectArt = "board" | "churn" | "stock" | "route";

export interface Project {
  id: string;
  repo: string;
  title: string;
  kind: string;
  desc: string;
  tags: string[];
  updated: string;
  art: ProjectArt;
  /** a real screenshot from the repository, when one exists */
  img?: string;
}

export const projects: Project[] = [
  {
    id: "campusflow",
    repo: "Campus-Transport-Tracking",
    title: "CampusFlow",
    kind: "Full-stack web app",
    desc: "A campus transport management and tracking app on the MERN stack — an operations dashboard for buses, drivers, routes, stops and schedules, live bus positions on a Leaflet map over Socket.IO, and a login-protected Express API backed by MongoDB.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "Leaflet"],
    updated: "Oct 2026",
    art: "route",
  },
  {
    id: "nqueens",
    repo: "N-Queens-Visualizer",
    title: "QUEEN-VISION",
    kind: "Algorithms · Backtracking",
    desc: "A Streamlit visualiser for the classic N-Queens problem. Watch backtracking place queens step by step on boards from 4×4 to 12×12, with conflicts highlighted, first-solution and all-solutions modes, and the trace and statistics exportable as CSV and JSON.",
    tags: ["Python", "Streamlit", "Backtracking", "NumPy", "pandas"],
    updated: "Oct 2026",
    art: "board",
    img: imgNQueens,
  },
  {
    id: "churn",
    repo: "customer-churn",
    title: "Customer Churn Prediction",
    kind: "Machine learning",
    desc: "A classification project that predicts which customers are likely to leave. The data is split and scaled with scikit-learn, a logistic regression model is trained, and the result is read out through an accuracy score, a classification report and a confusion matrix.",
    tags: ["Python", "scikit-learn", "Logistic regression", "pandas"],
    updated: "Jun 2026",
    art: "churn",
  },
  {
    id: "stock",
    repo: "stock-prediction-model",
    title: "Stock Prediction Model",
    kind: "Machine learning",
    desc: "Two approaches to predicting a stock's price from historical data, side by side: a linear regression baseline and a stacked LSTM neural network built with TensorFlow and Keras, each judged by mean squared error.",
    tags: ["Python", "TensorFlow", "Keras", "LSTM", "scikit-learn"],
    updated: "Jun 2026",
    art: "stock",
  },
];

/* ── My field: what the CSE (AIML) branch is built on ──────────────── */

export interface Pillar {
  num: string;
  title: string;
  focus: string;
  desc: string;
  topics: string[];
  /** id of the credential that backs this pillar, if any */
  proof?: string;
  /** ids of projects on this page that belong to this pillar */
  projects?: string[];
}

export const pillars: Pillar[] = [
  {
    num: "01",
    title: "Programming & problem-solving",
    focus: "Certified",
    desc: "Where every computer science degree starts: turning a problem into logic, and logic into clean, working code. Mine is grounded in Python, the language I am certified in.",
    topics: ["Python", "Logic building", "Debugging", "Clean code"],
    proof: "python",
  },
  {
    num: "02",
    title: "Data structures & algorithms",
    focus: "Core",
    desc: "How data is organised and how algorithms move through it — the part of computer science that decides whether a solution merely works, or works well.",
    topics: ["Arrays & lists", "Stacks & queues", "Trees & graphs", "Complexity"],
    projects: ["nqueens"],
  },
  {
    num: "03",
    title: "Mathematics for computing",
    focus: "Core",
    desc: "Discrete mathematics, linear algebra, probability and statistics. Machine learning is written in this language — it is the mathematics every model rests on.",
    topics: ["Discrete maths", "Linear algebra", "Probability", "Statistics"],
  },
  {
    num: "04",
    title: "Computer systems",
    focus: "Core",
    desc: "The layers beneath the code: how operating systems schedule work, how networks move data, and how databases keep it safe and quick to find.",
    topics: ["Operating systems", "Computer networks", "DBMS", "Software engineering"],
    projects: ["campusflow"],
  },
  {
    num: "05",
    title: "Machine learning",
    focus: "Internship",
    desc: "Systems that learn patterns from data instead of following hand-written rules. It is the heart of my specialisation, and the field of my internship as an Artificial Intelligence Intern.",
    topics: ["Supervised learning", "Training data", "Model evaluation", "Python tooling"],
    proof: "internship",
    projects: ["churn"],
  },
  {
    num: "06",
    title: "Deep learning & applications",
    focus: "Specialisation",
    desc: "Neural networks, and the places where AI meets the real world — language, vision, and the new systems being built on top of them.",
    topics: ["Neural networks", "NLP", "Computer vision", "Generative AI"],
    projects: ["stock"],
  },
];

/* ── Contact ───────────────────────────────────────────────────────── */

export const contact = {
  email: "prithamsardar605@gmail.com",
  phoneDisplay: "+91 86880 57146",
  phoneCopy: "+918688057146",
  phoneHref: "tel:+918688057146",
  linkedin: { handle: "in/sardar00", href: "https://www.linkedin.com/in/sardar00" },
  github: { handle: "sardar000000", href: GITHUB_URL },
};

/* ── Internship ────────────────────────────────────────────────────── */

export const internship = {
  role: "Artificial Intelligence Intern",
  org: "Codec Technologies Pvt. Ltd.",
  duration: "1 month",
  period: "15 May – 15 Jun 2026",
  approved: "AICTE & ICAC approved",
};

/* ── The B.Tech so far ─────────────────────────────────────────────── */

export interface Milestone {
  label: string;
  title: string;
  text: string;
  /** id of the credential this milestone links to */
  credential?: string;
  current?: boolean;
  next?: boolean;
}

export const journey: Milestone[] = [
  {
    label: "Where it started",
    title: "B.Tech in CSE (AIML)",
    text: "Enrolled in Computer Science & Engineering with a specialisation in Artificial Intelligence & Machine Learning.",
  },
  {
    label: "Certified",
    title: "Python foundations",
    text: "Completed Python Programming Foundations & Problem-Solving, certified by Instacks × Gradstreet.",
    credential: "python",
  },
  {
    label: "15 May – 15 Jun 2026",
    title: "Artificial Intelligence Intern",
    text: "A one-month, AICTE & ICAC approved internship at Codec Technologies Pvt. Ltd.",
    credential: "internship",
  },
  {
    label: "Right now",
    title: "Second year",
    text: "Working through the core of the degree, and building on the side — a churn model, a stock predictor, an N-Queens visualiser and a campus transport app are already on GitHub.",
    current: true,
  },
  {
    label: "What's next",
    title: "Your internship or project?",
    text: "I'm open to internships, hackathon teams and real problems to work on.",
    next: true,
  },
];

/* ── Certificates (as printed on the documents) ────────────────────── */

export interface Signatory {
  name: string;
  role: string;
}

export interface Detail {
  label: string;
  value: string;
}

interface CredentialBase {
  /** also the scan file key: certificate-<id>.jpg */
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  issuer: string;
  summary: string;
  skills: string[];
  awardedTo: string;
  credential: { label: string; value: string };
  details: Detail[];
  signatories: Signatory[];
}

export interface CourseCredential extends CredentialBase {
  kind: "course";
  awardedToRef: string;
  accreditation: string;
}

export interface InternshipCredential extends CredentialBase {
  kind: "internship";
  duration: string;
  approved: string;
  from: string;
  to: string;
}

export type Credential = CourseCredential | InternshipCredential;

export const credentials: Credential[] = [
  {
    id: "python",
    kind: "course",
    tab: "Python course",
    eyebrow: "Course completed",
    title: "Python Programming Foundations & Problem-Solving",
    issuer: "Instacks × Gradstreet",
    summary:
      "The foundations of Python programming, with a focus on solving problems rather than just writing code.",
    skills: ["Python", "Programming foundations", "Problem-solving"],
    awardedTo: "Pritham Sardar",
    awardedToRef: "CSE_AIML",
    accreditation: "ISO 9001:2015 Certified",
    credential: { label: "Credential ID", value: "CERT-PD-LLADV" },
    details: [
      { label: "Issued to", value: "Pritham Sardar · CSE_AIML" },
      { label: "Issued by", value: "Instacks × Gradstreet" },
      { label: "Accreditation", value: "ISO 9001:2015 certified" },
      { label: "Signed by", value: "Anil Kumar (CEO) · Gouse S (HR)" },
    ],
    signatories: [
      { name: "Anil Kumar", role: "CEO" },
      { name: "Gouse S", role: "HR" },
    ],
  },
  {
    id: "internship",
    kind: "internship",
    tab: "AI internship",
    eyebrow: "Internship completed",
    title: "Artificial Intelligence Intern",
    issuer: "Codec Technologies Pvt. Ltd.",
    summary:
      "A one-month AICTE & ICAC approved internship program, completed as an Artificial Intelligence Intern.",
    skills: ["Artificial Intelligence", "Internship", "AICTE & ICAC approved"],
    awardedTo: "Pritham Sardar",
    credential: { label: "AICTE ID", value: "CORPORATEb739e54bce59e1733940553" },
    details: [
      { label: "Awarded to", value: "Pritham Sardar" },
      { label: "Organisation", value: "Codec Technologies Pvt. Ltd." },
      { label: "Duration", value: "1 month · 15 May – 15 Jun 2026" },
      { label: "Signed by", value: "Dr. Anurag Shrivastava (Program Manager)" },
    ],
    signatories: [{ name: "Dr. Anurag Shrivastava", role: "Program Manager" }],
    duration: "1 Month",
    approved: "AICTE & ICAC Approved",
    from: "15/05/2026",
    to: "15/06/2026",
  },
];

/* ── Tickers ───────────────────────────────────────────────────────── */

export const tickerTop = [
  "Computer Science",
  "CSE (AIML)",
  "Python",
  "Problem-Solving",
  "Data Structures",
  "Machine Learning",
  "Mathematics",
  "B.Tech · 2nd Year",
];

export const tickerBottom = [
  "Have an idea?",
  "Let's talk",
  "B.Tech · CSE (AIML)",
  "Open to internships",
  "India → anywhere",
];

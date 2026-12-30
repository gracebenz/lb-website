// How the site names its PDFs. One place, so every page and upload agrees.
//
//  - Papers open at a clean address on the site, like lianbenz.com/papers/universal-basic-income,
//    with the tab title "Paper Title — Lian Benz", and download as "Paper Title - Lian Benz.pdf".
//  - The resume opens as "Lian Benz Resume" and downloads as "Lian Benz Resume.pdf".

export const OWNER = "Lian Benz";

export const RESUME_TITLE = `${OWNER} Resume`;
export const RESUME_DOWNLOAD_NAME = `${RESUME_TITLE}.pdf`;

// The title shown on the browser tab when a paper is opened.
export function paperTabTitle(title: string): string {
  const t = title.trim();
  return t ? `${t} — ${OWNER}` : OWNER;
}

// The file name a paper gets when someone downloads it.
// The title is kept as typed (&, accents, apostrophes and all). Only the few characters that
// computers don't allow in file names are changed: a colon becomes a dash ("Borders: A Study"
// -> "Borders - A Study"), a slash becomes a dash, and \ * ? " < > | are left out.
export function paperDownloadName(title: string): string {
  const safe = title
    .replace(/\s*:\s*/g, " - ")
    .replace(/\s*\/\s*/g, "-")
    .replace(/[\\*?"<>|\u0000-\u001f]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^[\s.]+|[\s.]+$/g, "")
    .slice(0, 120)
    .trim();
  return `${safe || "Paper"} - ${OWNER}.pdf`;
}

// Header value that shows the PDF in the browser and names it if saved,
// with the full name (accents etc.) for browsers that understand it.
export function inlinePdfDisposition(filename: string): string {
  const plain = filename.normalize("NFKD").replace(/[^\x20-\x7e]/g, "").replace(/"/g, "");
  return `inline; filename="${plain}"; filename*=UTF-8''${encodeURIComponent(filename)}`;
}

// Where uploaded papers are kept in storage, and the site address they open at.
export const PAPERS_FOLDER = "papers";
export const PAPERS_PATH = "/papers";

// The short name in a paper's address: "Euler Trails & Circuits" -> "euler-trails-and-circuits".
// (A web address can't hold "&", so here it becomes "and" rather than vanishing.)
export function paperSlug(title: string): string {
  const slug = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "") // "women's" -> "womens"
    .replace(/\s*&\s*/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return slug || "paper";
}

export function isPaperSlug(slug: string): boolean {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) && slug.length <= 90;
}

// "universal-basic-income-2" -> { base: "universal-basic-income", n: 2 }; no ending -> n: 1.
export function splitSlug(slug: string): { base: string; n: number } {
  const m = /^(.*)-(\d+)$/.exec(slug);
  if (m && Number(m[2]) >= 2) return { base: m[1], n: Number(m[2]) };
  return { base: slug, n: 1 };
}
export function joinSlug(base: string, n: number): string {
  return n === 1 ? base : `${base}-${n}`;
}
